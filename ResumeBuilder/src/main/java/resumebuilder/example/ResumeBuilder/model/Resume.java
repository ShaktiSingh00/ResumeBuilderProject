package resumebuilder.example.ResumeBuilder.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "resumes")
@Getter @Setter
public class Resume {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private User user;

    private String title;
    /** classic | modern | minimal */
    private String template = "classic";
    /** optional accent colour, e.g. #1e3a8a */
    private String color;
    /** set on every create/update; shown as "Last Updated" on the dashboard */
    private java.time.Instant updatedAt;
    private String fullName;
    private String email;
    private String phone;
    private String location;
    @Column(length = 2000)
    private String summary;

    @ElementCollection
    @CollectionTable(name = "resume_experiences", joinColumns = @JoinColumn(name = "resume_id"))
    @OrderColumn
    private List<Experience> experiences = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "resume_educations", joinColumns = @JoinColumn(name = "resume_id"))
    @OrderColumn
    private List<Education> educations = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "resume_skills", joinColumns = @JoinColumn(name = "resume_id"))
    @Column(name = "skill")
    @OrderColumn
    private List<String> skills = new ArrayList<>();
}
