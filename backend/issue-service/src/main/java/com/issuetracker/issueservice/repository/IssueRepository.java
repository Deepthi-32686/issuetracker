package com.issuetracker.issueservice.repository;

import com.issuetracker.issueservice.model.Issue;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface IssueRepository extends JpaRepository<Issue, Long> {

    long countByStatus(String status);

}
