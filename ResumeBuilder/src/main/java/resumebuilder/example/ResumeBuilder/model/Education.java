package resumebuilder.example.ResumeBuilder.model;

import jakarta.persistence.Embeddable;
import lombok.Getter;
import lombok.Setter;

@Embeddable
@Getter @Setter
public class Education {
    private String school;
    private String degree;
    private String startDate;
    private String endDate;
}
