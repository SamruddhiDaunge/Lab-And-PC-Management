package PC.LAB.Management.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import PC.LAB.Management.model.PC;

@Repository
public interface PcRepository extends JpaRepository<PC, Long> {

    List<PC> findByLab_IdOrderByPcNumber(Long labId);

    List<PC> findAllByOrderByLab_IdAscPcNumberAsc();
}