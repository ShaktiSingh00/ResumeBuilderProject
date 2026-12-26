package resumebuilder.example.ResumeBuilder.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfWriter;
import org.springframework.stereotype.Service;
import resumebuilder.example.ResumeBuilder.dto.Dtos.*;

import java.io.ByteArrayOutputStream;
import java.awt.Color;

@Service
public class PdfService {
    private static final Font NAME = new Font(Font.HELVETICA, 22, Font.BOLD);
    private static final Font HEAD = new Font(Font.HELVETICA, 12, Font.BOLD, new Color(37, 99, 235));
    private static final Font BOLD = new Font(Font.HELVETICA, 10.5f, Font.BOLD);
    private static final Font BODY = new Font(Font.HELVETICA, 10);
    private static final Font MUTED = new Font(Font.HELVETICA, 9, Font.ITALIC, Color.GRAY);

    public byte[] render(ResumeDto r) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document doc = new Document(PageSize.A4, 40, 40, 40, 40);
        PdfWriter.getInstance(doc, out);
        doc.open();

        doc.add(new Paragraph(nz(r.fullName()), NAME));
        String contact = String.join("  |  ", java.util.stream.Stream.of(r.email(), r.phone(), r.location())
                .filter(s -> s != null && !s.isBlank()).toList());
        Paragraph c = new Paragraph(contact, BODY);
        c.setSpacingAfter(8);
        doc.add(c);

        if (has(r.summary())) {
            section(doc, "SUMMARY");
            doc.add(new Paragraph(r.summary(), BODY));
        }
        if (r.experiences() != null && !r.experiences().isEmpty()) {
            section(doc, "EXPERIENCE");
            for (ExperienceDto e : r.experiences()) {
                doc.add(new Paragraph(nz(e.role()) + " — " + nz(e.company()), BOLD));
                doc.add(new Paragraph(nz(e.startDate()) + " – " + nz(e.endDate()), MUTED));
                if (has(e.description())) {
                    Paragraph p = new Paragraph(e.description(), BODY);
                    p.setSpacingAfter(6);
                    doc.add(p);
                }
            }
        }
        if (r.educations() != null && !r.educations().isEmpty()) {
            section(doc, "EDUCATION");
            for (EducationDto e : r.educations()) {
                doc.add(new Paragraph(nz(e.degree()) + " — " + nz(e.school()), BOLD));
                Paragraph p = new Paragraph(nz(e.startDate()) + " – " + nz(e.endDate()), MUTED);
                p.setSpacingAfter(6);
                doc.add(p);
            }
        }
        if (r.skills() != null && !r.skills().isEmpty()) {
            section(doc, "SKILLS");
            doc.add(new Paragraph(String.join(", ", r.skills()), BODY));
        }
        doc.close();
        return out.toByteArray();
    }

    private void section(Document doc, String title) {
        Paragraph p = new Paragraph(title, HEAD);
        p.setSpacingBefore(10);
        p.setSpacingAfter(4);
        doc.add(p);
    }

    private static boolean has(String s) { return s != null && !s.isBlank(); }
    private static String nz(String s) { return s == null ? "" : s; }
}
