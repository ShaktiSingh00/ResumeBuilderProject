package resumebuilder.example.ResumeBuilder.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import resumebuilder.example.ResumeBuilder.model.Payment;

import java.util.Optional;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
    Optional<Payment> findByRazorpayOrderId(String orderId);
}
