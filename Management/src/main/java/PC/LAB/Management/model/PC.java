package PC.LAB.Management.model;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Setter
@Getter
@AllArgsConstructor
@NoArgsConstructor

public class PC {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int pcNumber;
    private String os;
    private String processor;
    private int ram;
    private Long storage;
    private String status;

    @ManyToOne
    @JoinColumn(name = "lab_id")

    @JsonBackReference
    private Lab lab;

    @OneToMany(mappedBy = "pc",
               cascade = CascadeType.ALL,
               orphanRemoval = true)

    @JsonManagedReference
    private List<Issue> issues;
}