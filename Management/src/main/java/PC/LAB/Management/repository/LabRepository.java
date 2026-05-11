package PC.LAB.Management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import PC.LAB.Management.model.Lab;

@Repository
public interface LabRepository extends JpaRepository<Lab, Long> {

}