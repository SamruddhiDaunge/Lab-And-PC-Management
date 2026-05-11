package PC.LAB.Management.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import PC.LAB.Management.model.Lab;
import PC.LAB.Management.repository.LabRepository;

@Service
public class LabService {

    @Autowired
    private LabRepository labRepository;

    // Add Lab
    public Lab addLab(Lab lab) {
        return labRepository.save(lab);
    }

    // Get All Labs
    public List<Lab> getAllLabs() {
        return labRepository.findAll();
    }

    // Get Lab By Id
    public Lab getLabById(Long id) {
        return labRepository.findById(id).orElse(null);
    }

    // Update Lab
    public Lab updateLab(Long id, Lab updatedLab) {

        Lab existingLab = labRepository.findById(id).orElse(null);

        if (existingLab != null) {
            existingLab.setName(updatedLab.getName());
            existingLab.setCapacity(updatedLab.getCapacity());
            existingLab.setIncharge(updatedLab.getIncharge());
            existingLab.setDepartment(updatedLab.getDepartment());

            return labRepository.save(existingLab);
        }

        return null;
    }

    // Delete Lab
    public String deleteLab(Long id) {

        if (labRepository.existsById(id)) {
            labRepository.deleteById(id);
            return "Lab Deleted Successfully";
        }

        return "Lab Not Found";
    }
}