package com.issue.tracker.service;

import com.issue.tracker.model.Issue;
import com.issue.tracker.repository.IssueRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class IssueService {
    private final IssueRepository issueRepository;
    
    public Issue createIssue(Issue issue) {
        issue.setCreatedAt(LocalDateTime.now());
        issue.setUpdatedAt(LocalDateTime.now());
        return issueRepository.save(issue);
    }
    
    public List<Issue> findAll() {
        return issueRepository.findAll();
    }
    
    public Optional<Issue> findById(Long id) {
        return issueRepository.findById(id);
    }
    
    public List<Issue> findByReporterId(Long reporterId) {
        return issueRepository.findByReporterId(reporterId);
    }
    
    public List<Issue> findByAssigneeId(Long assigneeId) {
        return issueRepository.findByAssigneeId(assigneeId);
    }
    
    public List<Issue> findByStatus(String status) {
        return issueRepository.findByStatus(status);
    }
    
    public Issue updateIssue(Long id, Issue issueDetails) {
        Issue issue = issueRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Issue not found with id: " + id));
        
        issue.setTitle(issueDetails.getTitle());
        issue.setDescription(issueDetails.getDescription());
        issue.setStatus(issueDetails.getStatus());
        issue.setPriority(issueDetails.getPriority());
        issue.setAssigneeId(issueDetails.getAssigneeId());
        issue.setReporterId(issueDetails.getReporterId());
        issue.setUpdatedAt(LocalDateTime.now());
        
        return issueRepository.save(issue);
    }
    
    public void deleteIssue(Long id) {
        issueRepository.deleteById(id);
    }
}