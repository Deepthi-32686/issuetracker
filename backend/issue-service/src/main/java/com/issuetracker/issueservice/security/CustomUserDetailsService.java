package com.issuetracker.issueservice.security;

import com.issuetracker.issueservice.model.User;
import com.issuetracker.issueservice.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        // Here we assume username or email can be used, let's stick to username for UserDetailsService
        // Or we can find by username if the repository supports it. Let's check repository later.
        // Assuming findByUsername exists or we add it. 
        // For now, let's use a dummy implementation that will fail until we update UserRepository
        Optional<User> user = userRepository.findByUsername(username);
        
        if (user.isEmpty()) {
            throw new UsernameNotFoundException("User not found with username: " + username);
        }
        
        return new CustomUserDetails(user.get());
    }
}
