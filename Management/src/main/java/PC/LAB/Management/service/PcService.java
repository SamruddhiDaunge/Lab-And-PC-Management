package PC.LAB.Management.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import PC.LAB.Management.model.Lab;
import PC.LAB.Management.model.PC;
import PC.LAB.Management.repository.LabRepository;
import PC.LAB.Management.repository.PcRepository;

@Service
public class PcService{

    @Autowired
    private PcRepository pcRepository;

    @Autowired
    private LabRepository labRepository;

    // Add PC
    public PC addPC(Long labId, PC pc) {

        Lab lab = labRepository.findById(labId).orElse(null);

        if (lab != null) {

            // Find next PC number inside this lab
            List<PC> pcs = pcRepository.findByLab_IdOrderByPcNumber(labId);

            int nextPcNumber = pcs.size() + 1;

            pc.setPcNumber(nextPcNumber);

            pc.setLab(lab);

            return pcRepository.save(pc);
        }

        return null;
    }

    // Get All PCs
    public List<PC> getAllPCs() {
        return pcRepository.findAllByOrderByLab_IdAscPcNumberAsc();
    }

    // Get PCs By Lab
    public List<PC> getPCsByLab(Long labId) {
        return pcRepository.findByLab_IdOrderByPcNumber(labId);
    }

    // Get PC By Id
    public PC getPCById(Long id) {
        return pcRepository.findById(id).orElse(null);
    }

    // Update PC
    public PC updatePC(Long id, PC updatedPC) {

        PC existingPC = pcRepository.findById(id).orElse(null);

        if (existingPC != null) {

            existingPC.setOs(updatedPC.getOs());
            existingPC.setProcessor(updatedPC.getProcessor());
            existingPC.setRam(updatedPC.getRam());
            existingPC.setStorage(updatedPC.getStorage());
            existingPC.setStatus(updatedPC.getStatus());

            return pcRepository.save(existingPC);
        }

        return null;
    }

    // Delete PC
    public String deletePC(Long id) {

        if (pcRepository.existsById(id)) {

            pcRepository.deleteById(id);

            return "PC Deleted Successfully";
        }

        return "PC Not Found";
    }
}