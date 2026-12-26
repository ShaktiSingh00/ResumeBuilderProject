package resumebuilder.example.ResumeBuilder.controller;

import jakarta.validation.Valid;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import resumebuilder.example.ResumeBuilder.dto.Dtos.*;
import resumebuilder.example.ResumeBuilder.model.User;
import resumebuilder.example.ResumeBuilder.service.PaymentService;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {
    private final PaymentService service;

    public PaymentController(PaymentService service) { this.service = service; }

    @PostMapping("/order")
    public OrderResponse order(@AuthenticationPrincipal User u) { return service.createOrder(u); }

    @PostMapping("/verify")
    public UserDto verify(@AuthenticationPrincipal User u, @Valid @RequestBody VerifyRequest r) {
        return service.verify(u, r);
    }
}
