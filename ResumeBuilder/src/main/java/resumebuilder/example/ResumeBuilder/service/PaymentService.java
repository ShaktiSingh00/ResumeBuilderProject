package resumebuilder.example.ResumeBuilder.service;

import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import resumebuilder.example.ResumeBuilder.dto.Dtos.*;
import resumebuilder.example.ResumeBuilder.model.Payment;
import resumebuilder.example.ResumeBuilder.model.User;
import resumebuilder.example.ResumeBuilder.repo.PaymentRepository;
import resumebuilder.example.ResumeBuilder.repo.UserRepository;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.HexFormat;

@Service
public class PaymentService {
    private final PaymentRepository payments;
    private final UserRepository users;
    private final String keyId;
    private final String keySecret;
    private final long pricePaise;

    public PaymentService(PaymentRepository payments, UserRepository users,
                          @Value("${razorpay.key-id}") String keyId,
                          @Value("${razorpay.key-secret}") String keySecret,
                          @Value("${app.price-paise}") long pricePaise) {
        this.payments = payments;
        this.users = users;
        this.keyId = keyId;
        this.keySecret = keySecret;
        this.pricePaise = pricePaise;
    }

    public OrderResponse createOrder(User user) {
        try {
            RazorpayClient client = new RazorpayClient(keyId, keySecret);
            JSONObject req = new JSONObject();
            req.put("amount", pricePaise);
            req.put("currency", "INR");
            req.put("receipt", "user_" + user.getId() + "_" + System.currentTimeMillis());
            Order order = client.orders.create(req);

            Payment p = new Payment();
            p.setUser(user);
            p.setRazorpayOrderId(order.get("id"));
            p.setAmountPaise(pricePaise);
            payments.save(p);
            return new OrderResponse(p.getRazorpayOrderId(), pricePaise, "INR", keyId);
        } catch (RazorpayException e) {
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY, "Could not create Razorpay order: " + e.getMessage());
        }
    }

    @Transactional
    public UserDto verify(User user, VerifyRequest v) {
        Payment p = payments.findByRazorpayOrderId(v.razorpayOrderId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Unknown order"));
        if (!p.getUser().getId().equals(user.getId()))
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Order belongs to another user");

        String expected = hmacSha256(v.razorpayOrderId() + "|" + v.razorpayPaymentId(), keySecret);
        if (!MessageDigest.isEqual(expected.getBytes(StandardCharsets.UTF_8),
                v.razorpaySignature().getBytes(StandardCharsets.UTF_8)))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid payment signature");

        p.setRazorpayPaymentId(v.razorpayPaymentId());
        p.setStatus("PAID");
        User u = users.findById(user.getId()).orElseThrow();
        u.setPremium(true);
        return new UserDto(u.getId(), u.getName(), u.getEmail(), u.isPremium());
    }

    private static String hmacSha256(String data, String secret) {
        try {
            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            return HexFormat.of().formatHex(mac.doFinal(data.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }
}
