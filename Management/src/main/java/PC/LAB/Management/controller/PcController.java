package PC.LAB.Management.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import PC.LAB.Management.model.PC;
import PC.LAB.Management.service.PcService;

@RestController
@RequestMapping("/pcs")
@CrossOrigin("*")
public class PcController {

    @Autowired
    private PcService pcService;

    // Add PC to Lab
    @PostMapping("/lab/{labId}")
    public PC addPC(@PathVariable Long labId,
                    @RequestBody PC pc) {

        return pcService.addPC(labId, pc);
    }

    // Get All PCs
    @GetMapping
    public List<PC> getAllPCs() {
        return pcService.getAllPCs();
    }

    // Get PCs By Lab
    @GetMapping("/lab/{labId}")
    public List<PC> getPCsByLab(@PathVariable Long labId) {

        return pcService.getPCsByLab(labId);
    }

    // Get PC By Id
    @GetMapping("/{id}")
    public PC getPCById(@PathVariable Long id) {
        return pcService.getPCById(id);
    }

    // Update PC
    @PutMapping("/{id}")
    public PC updatePC(@PathVariable Long id,
                       @RequestBody PC pc) {

        return pcService.updatePC(id, pc);
    }

    // Delete PC
    @DeleteMapping("/{id}")
    public String deletePC(@PathVariable Long id) {
        return pcService.deletePC(id);
    }
}