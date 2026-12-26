package resumebuilder.example.ResumeBuilder.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import resumebuilder.example.ResumeBuilder.dto.Dtos.*;
import resumebuilder.example.ResumeBuilder.model.User;
import resumebuilder.example.ResumeBuilder.repo.UserRepository;
import resumebuilder.example.ResumeBuilder.security.JwtService;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthController(UserRepository users, PasswordEncoder encoder, JwtService jwt) {
        this.users = users;
        this.encoder = encoder;
        this.jwt = jwt;
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest r) {
        String email = r.email().trim().toLowerCase();
        if (users.existsByEmail(email))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Email already registered");
        User u = new User();
        u.setName(r.name());
        u.setEmail(email);
        u.setPassword(encoder.encode(r.password()));
        users.save(u);
        return new AuthResponse(jwt.generate(email), dto(u));
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest r) {
        String email = r.email().trim().toLowerCase();
        User u = users.findByEmail(email)
                .filter(x -> encoder.matches(r.password(), x.getPassword()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        return new AuthResponse(jwt.generate(email), dto(u));
    }

    @GetMapping("/me")
    public UserDto me(@AuthenticationPrincipal User user) {
        return dto(users.findById(user.getId()).orElseThrow());
    }

    static UserDto dto(User u) {
        return new UserDto(u.getId(), u.getName(), u.getEmail(), u.isPremium());
    }
}
