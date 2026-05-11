package PC.LAB.Management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import PC.LAB.Management.model.Issue;

@Repository
public interface IssueRepository extends JpaRepository<Issue, Long> {

    List<Issue> findByPc_Id(Long pcId);

    List<Issue> findByStatus(String status);
}