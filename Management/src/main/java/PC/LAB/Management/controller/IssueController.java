package PC.LAB.Management.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import PC.LAB.Management.model.Issue;
import PC.LAB.Management.service.IssueService;

@RestController
@RequestMapping("/issues")
@CrossOrigin("*")
public class IssueController {

    @Autowired
    private IssueService issueService;

    // Add Issue to PC
    @PostMapping("/pc/{pcId}")
    public Issue addIssue(@PathVariable Long pcId,
                          @RequestBody Issue issue) {

        return issueService.addIssue(pcId, issue);
    }

    // Get All Issues
    @GetMapping
    public List<Issue> getAllIssues() {
        return issueService.getAllIssues();
    }

    // Get Issues By PC
    @GetMapping("/pc/{pcId}")
    public List<Issue> getIssuesByPC(@PathVariable Long pcId) {

        return issueService.getIssuesByPC(pcId);
    }

    // Get Issue By Id
    @GetMapping("/{id}")
    public Issue getIssueById(@PathVariable Long id) {
        return issueService.getIssueById(id);
    }

    // Update Issue
    @PutMapping("/{id}")
    public Issue updateIssue(@PathVariable Long id,
                             @RequestBody Issue issue) {

        return issueService.updateIssue(id, issue);
    }

    // Delete Issue
    @DeleteMapping("/{id}")
    public String deleteIssue(@PathVariable Long id) {
        return issueService.deleteIssue(id);
    }
}