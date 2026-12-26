package resumebuilder.example.ResumeBuilder.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.List;

public final class Dtos {
    private Dtos() {}

    public record RegisterRequest(@NotBlank String name, @Email @NotBlank String email,
                                  @NotBlank @Size(min = 6) String password) {}
    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}
    public record UserDto(Long id, String name, String email, boolean premium) {}
    public record AuthResponse(String token, UserDto user) {}

    public record ExperienceDto(String company, String role, String startDate, String endDate, String description) {}
    public record EducationDto(String school, String degree, String startDate, String endDate) {}
    public record ResumeDto(Long id, String title, String template, String color, String fullName, String email, String phone, String location,
                            String summary, List<ExperienceDto> experiences, List<EducationDto> educations,
                            List<String> skills, String updatedAt) {}

    public record OrderResponse(String orderId, long amount, String currency, String keyId) {}
    public record VerifyRequest(@NotBlank String razorpayOrderId, @NotBlank String razorpayPaymentId,
                                @NotBlank String razorpaySignature) {}
}
