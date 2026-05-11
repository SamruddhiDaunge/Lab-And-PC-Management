package PC.LAB.Management.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import PC.LAB.Management.model.Lab;
import PC.LAB.Management.service.LabService;

@RestController
@RequestMapping("/labs")
@CrossOrigin("*")
public class LabController {

    @Autowired
    private LabService labService;

    // Add Lab
    @PostMapping
    public Lab addLab(@RequestBody Lab lab) {
        return labService.addLab(lab);
    }

    // Get All Labs
    @GetMapping
    public List<Lab> getAllLabs() {
        return labService.getAllLabs();
    }

    // Get Lab By Id
    @GetMapping("/{id}")
    public Lab getLabById(@PathVariable Long id) {
        return labService.getLabById(id);
    }

    // Update Lab
    @PutMapping("/{id}")
    public Lab updateLab(@PathVariable Long id,
                         @RequestBody Lab lab) {

        return labService.updateLab(id, lab);
    }

    // Delete Lab
    @DeleteMapping("/{id}")
    public String deleteLab(@PathVariable Long id) {
        return labService.deleteLab(id);
    }
}