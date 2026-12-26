package resumebuilder.example.ResumeBuilder.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.Instant;

@Entity
@Table(name = "payments")
@Getter @Setter
public class Payment {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private User user;
    @Column(unique = true, nullable = false)
    private String razorpayOrderId;
    private String razorpayPaymentId;
    private long amountPaise;
    private String currency = "INR";
    /** CREATED or PAID */
    private String status = "CREATED";
    private Instant createdAt = Instant.now();
}
