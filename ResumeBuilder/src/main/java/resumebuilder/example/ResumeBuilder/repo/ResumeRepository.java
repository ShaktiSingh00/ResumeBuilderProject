package resumebuilder.example.ResumeBuilder.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import resumebuilder.example.ResumeBuilder.model.Resume;

import java.util.List;
import java.util.Optional;

public interface ResumeRepository extends JpaRepository<Resume, Long> {
    List<Resume> findByUserIdOrderByIdDesc(Long userId);
    Optional<Resume> findByIdAndUserId(Long id, Long userId);
}
