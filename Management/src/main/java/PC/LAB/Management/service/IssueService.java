package PC.LAB.Management.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import PC.LAB.Management.model.Issue;
import PC.LAB.Management.model.PC;
import PC.LAB.Management.repository.IssueRepository;
import PC.LAB.Management.repository.PcRepository;

@Service
public class IssueService {

    @Autowired
    private IssueRepository issueRepository;

    @Autowired
    private PcRepository pcRepository;

    // Add Issue
    public Issue addIssue(Long pcId, Issue issue) {

        PC pc = pcRepository.findById(pcId).orElse(null);

        if (pc != null) {

            issue.setPc(pc);

            issue.setDate(LocalDate.now());

            return issueRepository.save(issue);
        }

        return null;
    }

    // Get All Issues
    public List<Issue> getAllIssues() {
        return issueRepository.findAll();
    }

    // Get Issues By PC
    public List<Issue> getIssuesByPC(Long pcId) {
        return issueRepository.findByPc_Id(pcId);
    }

    // Get Issue By Id
    public Issue getIssueById(Long id) {
        return issueRepository.findById(id).orElse(null);
    }

    // Update Issue
    public Issue updateIssue(Long id, Issue updatedIssue) {

        Issue existingIssue = issueRepository.findById(id).orElse(null);

        if (existingIssue != null) {

            existingIssue.setType(updatedIssue.getType());
            existingIssue.setDesc(updatedIssue.getDesc());
            existingIssue.setStatus(updatedIssue.getStatus());

            return issueRepository.save(existingIssue);
        }

        return null;
    }

    // Delete Issue
    public String deleteIssue(Long id) {

        if (issueRepository.existsById(id)) {

            issueRepository.deleteById(id);

            return "Issue Deleted Successfully";
        }

        return "Issue Not Found";
    }
}