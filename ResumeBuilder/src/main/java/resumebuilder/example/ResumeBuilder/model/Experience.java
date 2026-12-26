package resumebuilder.example.ResumeBuilder.model;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.Getter;
import lombok.Setter;

@Embeddable
@Getter @Setter
public class Experience {
    private String company;
    private String role;
    private String startDate;
    private String endDate;
    @Column(length = 2000)
    private String description;
}
