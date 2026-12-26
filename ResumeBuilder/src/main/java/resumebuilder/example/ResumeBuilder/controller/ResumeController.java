package resumebuilder.example.ResumeBuilder.controller;

import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import resumebuilder.example.ResumeBuilder.dto.Dtos.ResumeDto;
import resumebuilder.example.ResumeBuilder.model.User;
import resumebuilder.example.ResumeBuilder.repo.UserRepository;
import resumebuilder.example.ResumeBuilder.service.PdfService;
import resumebuilder.example.ResumeBuilder.service.ResumeService;

import java.util.List;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {
    private final ResumeService service;
    private final PdfService pdf;
    private final UserRepository users;

    public ResumeController(ResumeService service, PdfService pdf, UserRepository users) {
        this.service = service;
        this.pdf = pdf;
        this.users = users;
    }

    @GetMapping
    public List<ResumeDto> list(@AuthenticationPrincipal User u) { return service.list(u); }

    @GetMapping("/{id}")
    public ResumeDto get(@AuthenticationPrincipal User u, @PathVariable Long id) { return service.get(u, id); }

    @PostMapping
    public ResumeDto create(@AuthenticationPrincipal User u, @RequestBody ResumeDto dto) { return service.create(u, dto); }

    @PutMapping("/{id}")
    public ResumeDto update(@AuthenticationPrincipal User u, @PathVariable Long id, @RequestBody ResumeDto dto) {
        return service.update(u, id, dto);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@AuthenticationPrincipal User u, @PathVariable Long id) {
        service.delete(u, id);
        return ResponseEntity.noContent().build();
    }

    /** PDF download is a paid feature: 402 until the user's Razorpay payment is verified. */
    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> download(@AuthenticationPrincipal User u, @PathVariable Long id) {
        if (!users.findById(u.getId()).orElseThrow().isPremium())
            throw new ResponseStatusException(HttpStatus.PAYMENT_REQUIRED, "Payment required to download PDF");
        byte[] bytes = pdf.render(service.get(u, id));
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=resume-" + id + ".pdf")
                .contentType(MediaType.APPLICATION_PDF)
                .body(bytes);
    }
}
