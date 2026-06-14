package com.issuetracker.issueservice.controller;

import com.issuetracker.issueservice.model.Issue;

import com.issuetracker.issueservice.repository.IssueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin("*")
public class IssueController {

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private com.issuetracker.issueservice.repository.UserRepository userRepository;

    @GetMapping
    public List<Issue> getAllIssues(org.springframework.security.core.Authentication authentication) {
        com.issuetracker.issueservice.security.CustomUserDetails userDetails = 
                (com.issuetracker.issueservice.security.CustomUserDetails) authentication.getPrincipal();
        boolean isAdmin = userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        
        if (isAdmin) {
            return issueRepository.findAll();
        } else {
            // Alternatively, we could create a custom query findByUser_Id, but we can filter here for simplicity.
            return issueRepository.findAll().stream()
                    .filter(issue -> issue.getUser() != null && issue.getUser().getId().equals(userDetails.getUser().getId()))
                    .toList();
        }
    }

    @PostMapping
    public ResponseEntity<?> createIssue(@RequestBody Issue issue, org.springframework.security.core.Authentication authentication) {
        if (authentication != null && authentication.getPrincipal() instanceof com.issuetracker.issueservice.security.CustomUserDetails) {
            com.issuetracker.issueservice.security.CustomUserDetails userDetails = 
                    (com.issuetracker.issueservice.security.CustomUserDetails) authentication.getPrincipal();
            issue.setUser(userDetails.getUser());
        }
        return ResponseEntity.ok(issueRepository.save(issue));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getIssueById(@PathVariable Long id, org.springframework.security.core.Authentication authentication) {
        return issueRepository.findById(id)
                .map(issue -> {
                    com.issuetracker.issueservice.security.CustomUserDetails userDetails = 
                            (com.issuetracker.issueservice.security.CustomUserDetails) authentication.getPrincipal();
                    boolean isAdmin = userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
                    if (!isAdmin && (issue.getUser() == null || !issue.getUser().getId().equals(userDetails.getUser().getId()))) {
                        return ResponseEntity.status(403).body("Forbidden");
                    }
                    return ResponseEntity.ok(issue);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateIssue(
            @PathVariable Long id,
            @RequestBody Issue updatedIssue,
            org.springframework.security.core.Authentication authentication) {

        return issueRepository.findById(id)
                .map(issue -> {
                    com.issuetracker.issueservice.security.CustomUserDetails userDetails = 
                            (com.issuetracker.issueservice.security.CustomUserDetails) authentication.getPrincipal();
                    boolean isAdmin = userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
                    if (!isAdmin && (issue.getUser() == null || !issue.getUser().getId().equals(userDetails.getUser().getId()))) {
                        return ResponseEntity.status(403).body("Forbidden");
                    }

                    issue.setTitle(updatedIssue.getTitle());
                    issue.setDescription(updatedIssue.getDescription());
                    issue.setStatus(updatedIssue.getStatus());
                    if(updatedIssue.getPriority() != null) {
                        issue.setPriority(updatedIssue.getPriority());
                    }

                    return ResponseEntity.ok(issueRepository.save(issue));
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteIssue(@PathVariable Long id, org.springframework.security.core.Authentication authentication) {
        return issueRepository.findById(id)
                .map(issue -> {
                    com.issuetracker.issueservice.security.CustomUserDetails userDetails = 
                            (com.issuetracker.issueservice.security.CustomUserDetails) authentication.getPrincipal();
                    boolean isAdmin = userDetails.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
                    if (!isAdmin && (issue.getUser() == null || !issue.getUser().getId().equals(userDetails.getUser().getId()))) {
                        return ResponseEntity.status(403).body("Forbidden");
                    }
                    issueRepository.deleteById(id);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("totalIssues", issueRepository.count());
        stats.put("openIssues", issueRepository.countByStatus("OPEN"));
        stats.put("inProgressIssues", issueRepository.countByStatus("IN_PROGRESS"));
        stats.put("closedIssues", issueRepository.countByStatus("CLOSED"));
        return stats;
    }
}
