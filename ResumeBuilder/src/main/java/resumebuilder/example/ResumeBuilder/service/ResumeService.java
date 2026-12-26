package resumebuilder.example.ResumeBuilder.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import resumebuilder.example.ResumeBuilder.dto.Dtos.*;
import resumebuilder.example.ResumeBuilder.model.*;
import resumebuilder.example.ResumeBuilder.repo.ResumeRepository;

import java.util.ArrayList;
import java.util.List;

@Service
@Transactional
public class ResumeService {
    private final ResumeRepository repo;

    public ResumeService(ResumeRepository repo) {
        this.repo = repo;
    }

    @Transactional(readOnly = true)
    public List<ResumeDto> list(User user) {
        return repo.findByUserIdOrderByIdDesc(user.getId()).stream().map(this::toDto).toList();
    }

    @Transactional(readOnly = true)
    public ResumeDto get(User user, Long id) {
        return toDto(find(user, id));
    }

    public ResumeDto create(User user, ResumeDto dto) {
        Resume r = new Resume();
        r.setUser(user);
        apply(r, dto);
        return toDto(repo.save(r));
    }

    public ResumeDto update(User user, Long id, ResumeDto dto) {
        Resume r = find(user, id);
        apply(r, dto);
        return toDto(repo.save(r));
    }

    public void delete(User user, Long id) {
        repo.delete(find(user, id));
    }

    private Resume find(User user, Long id) {
        return repo.findByIdAndUserId(id, user.getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Resume not found"));
    }

    private void apply(Resume r, ResumeDto d) {
        r.setTitle(d.title() == null || d.title().isBlank() ? "Untitled resume" : d.title());
        r.setTemplate(d.template() == null || d.template().isBlank() ? "classic" : d.template());
        r.setUpdatedAt(java.time.Instant.now());
        r.setColor(d.color() != null && d.color().matches("^#[0-9a-fA-F]{6}$") ? d.color() : null);
        r.setFullName(d.fullName());
        r.setEmail(d.email());
        r.setPhone(d.phone());
        r.setLocation(d.location());
        r.setSummary(d.summary());

        r.getExperiences().clear();
        if (d.experiences() != null) for (ExperienceDto e : d.experiences()) {
            Experience x = new Experience();
            x.setCompany(e.company()); x.setRole(e.role());
            x.setStartDate(e.startDate()); x.setEndDate(e.endDate()); x.setDescription(e.description());
            r.getExperiences().add(x);
        }
        r.getEducations().clear();
        if (d.educations() != null) for (EducationDto e : d.educations()) {
            Education x = new Education();
            x.setSchool(e.school()); x.setDegree(e.degree());
            x.setStartDate(e.startDate()); x.setEndDate(e.endDate());
            r.getEducations().add(x);
        }
        r.getSkills().clear();
        if (d.skills() != null) r.getSkills().addAll(d.skills());
    }

    private ResumeDto toDto(Resume r) {
        return new ResumeDto(r.getId(), r.getTitle(),
                r.getTemplate() == null ? "classic" : r.getTemplate(), r.getColor(), r.getFullName(), r.getEmail(), r.getPhone(), r.getLocation(),
                r.getSummary(),
                r.getExperiences().stream().map(e -> new ExperienceDto(e.getCompany(), e.getRole(),
                        e.getStartDate(), e.getEndDate(), e.getDescription())).toList(),
                r.getEducations().stream().map(e -> new EducationDto(e.getSchool(), e.getDegree(),
                        e.getStartDate(), e.getEndDate())).toList(),
                new ArrayList<>(r.getSkills()),
                r.getUpdatedAt() == null ? null : r.getUpdatedAt().toString());
    }
}
