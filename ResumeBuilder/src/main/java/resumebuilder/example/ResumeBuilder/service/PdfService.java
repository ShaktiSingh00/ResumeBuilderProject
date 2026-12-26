package resumebuilder.example.ResumeBuilder.service;

import com.lowagie.text.*;
import com.lowagie.text.pdf.*;
import com.lowagie.text.pdf.draw.LineSeparator;
import org.springframework.stereotype.Service;
import resumebuilder.example.ResumeBuilder.dto.Dtos.*;

import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.util.List;
import java.util.function.Consumer;
import java.util.stream.Stream;

/** Renders a resume to PDF. Templates: classic, modern, minimal, executive, sidebar, elegant. */
@Service
public class PdfService {
    private static final Color NAVY = new Color(15, 23, 42);
    private static final Color SIDEBAR = new Color(30, 41, 59);

    private record Style(Font name, Font head, Font bold, Font body, Font muted, boolean centered, boolean rule) {}

    private static Style style(int family, Color accent, Color nameColor, boolean centered, boolean rule) {
        return new Style(
                new Font(family, 22, Font.BOLD, nameColor),
                new Font(family, 12, Font.BOLD, accent),
                new Font(family, 10.5f, Font.BOLD),
                new Font(family, 10),
                new Font(family, 9, Font.ITALIC, Color.GRAY),
                centered, rule);
    }

    public byte[] render(ResumeDto r) {
        String t = r.template() == null ? "classic" : r.template();
        Color custom = r.color() != null && r.color().matches("^#[0-9a-fA-F]{6}$") ? Color.decode(r.color()) : null;
        Color panel = custom != null ? custom : SIDEBAR;
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        boolean full = t.equals("sidebar") || t.equals("executive");
        Document doc = full ? new Document(PageSize.A4, 0, 0, 0, 30) : new Document(PageSize.A4, 40, 40, 40, 40);
        PdfWriter writer = PdfWriter.getInstance(doc, out);
        if (t.equals("sidebar")) {
            writer.setPageEvent(new PdfPageEventHelper() {
                @Override public void onEndPage(PdfWriter w, Document d) {
                    PdfContentByte cb = w.getDirectContentUnder();
                    cb.setColorFill(panel);
                    cb.rectangle(0, 0, 200, d.getPageSize().getHeight());
                    cb.fill();
                }
            });
        }
        doc.open();
        switch (t) {
            case "executive" -> executive(doc, r, custom != null ? custom : NAVY);
            case "sidebar" -> sidebar(doc, r, panel);
            case "modern" -> simple(doc, r, style(Font.HELVETICA, pick(custom, new Color(5, 150, 105)), pick(custom, new Color(5, 150, 105)), false, false));
            case "minimal" -> simple(doc, r, style(Font.HELVETICA, pick(custom, Color.DARK_GRAY), Color.BLACK, true, false));
            case "elegant" -> simple(doc, r, style(Font.TIMES_ROMAN, pick(custom, new Color(120, 53, 15)), Color.BLACK, true, true));
            default -> simple(doc, r, style(Font.HELVETICA, pick(custom, new Color(37, 99, 235)), Color.BLACK, false, false));
        }
        doc.close();
        return out.toByteArray();
    }

    // ---- layouts ----

    private void simple(Document doc, ResumeDto r, Style s) {
        Paragraph name = new Paragraph(nz(r.fullName()), s.name());
        Paragraph contact = new Paragraph(contact(r), s.body());
        contact.setSpacingAfter(8);
        if (s.centered()) { name.setAlignment(Element.ALIGN_CENTER); contact.setAlignment(Element.ALIGN_CENTER); }
        doc.add(name);
        doc.add(contact);
        body(doc::add, r, s, true);
    }

    private void executive(Document doc, ResumeDto r, Color navy) {
        Style s = style(Font.HELVETICA, navy, Color.WHITE, false, true);
        PdfPTable banner = new PdfPTable(1);
        banner.setWidthPercentage(100);
        PdfPCell cell = new PdfPCell();
        cell.setBackgroundColor(navy);
        cell.setBorder(Rectangle.NO_BORDER);
        cell.setPadding(30);
        cell.addElement(new Paragraph(nz(r.fullName()), s.name()));
        cell.addElement(new Paragraph(contact(r), new Font(Font.HELVETICA, 10, Font.NORMAL, new Color(203, 213, 225))));
        banner.addCell(cell);
        doc.add(banner);

        PdfPTable content = new PdfPTable(1);
        content.setWidthPercentage(100);
        PdfPCell c = new PdfPCell();
        c.setBorder(Rectangle.NO_BORDER);
        c.setPadding(30);
        body(c::addElement, r, s, true);
        content.addCell(c);
        doc.add(content);
    }

    private void sidebar(Document doc, ResumeDto r, Color panel) {
        Font white = new Font(Font.HELVETICA, 10, Font.NORMAL, Color.WHITE);
        Font light = new Font(Font.HELVETICA, 12, Font.BOLD, new Color(147, 197, 253));
        PdfPTable table = new PdfPTable(new float[]{200, 395});
        table.setWidthPercentage(100);

        PdfPCell left = new PdfPCell();
        left.setBorder(Rectangle.NO_BORDER);
        left.setPadding(20);
        left.addElement(new Paragraph(nz(r.fullName()), new Font(Font.HELVETICA, 20, Font.BOLD, Color.WHITE)));
        Paragraph gap = new Paragraph(" ", white);
        left.addElement(gap);
        Stream.of(r.email(), r.phone(), r.location()).filter(PdfService::has)
                .forEach(x -> left.addElement(new Paragraph(x, white)));
        if (r.skills() != null && !r.skills().isEmpty()) {
            Paragraph h = new Paragraph("SKILLS", light);
            h.setSpacingBefore(16);
            h.setSpacingAfter(4);
            left.addElement(h);
            r.skills().forEach(x -> left.addElement(new Paragraph(x, white)));
        }

        PdfPCell right = new PdfPCell();
        right.setBorder(Rectangle.NO_BORDER);
        right.setPadding(25);
        Style s = style(Font.HELVETICA, panel, Color.BLACK, false, false);
        body(right::addElement, r, s, false);

        table.addCell(left);
        table.addCell(right);
        doc.add(table);
    }

    /** Summary, experience, education (and optionally skills) — shared by every layout. */
    private void body(Consumer<Element> out, ResumeDto r, Style s, boolean withSkills) {
        if (has(r.summary())) {
            section(out, s, "SUMMARY");
            out.accept(new Paragraph(r.summary(), s.body()));
        }
        List<ExperienceDto> exp = r.experiences();
        if (exp != null && !exp.isEmpty()) {
            section(out, s, "EXPERIENCE");
            for (ExperienceDto e : exp) {
                out.accept(new Paragraph(nz(e.role()) + " — " + nz(e.company()), s.bold()));
                out.accept(new Paragraph(nz(e.startDate()) + " – " + nz(e.endDate()), s.muted()));
                if (has(e.description())) {
                    Paragraph p = new Paragraph(e.description(), s.body());
                    p.setSpacingAfter(6);
                    out.accept(p);
                }
            }
        }
        List<EducationDto> edu = r.educations();
        if (edu != null && !edu.isEmpty()) {
            section(out, s, "EDUCATION");
            for (EducationDto e : edu) {
                out.accept(new Paragraph(nz(e.degree()) + " — " + nz(e.school()), s.bold()));
                Paragraph p = new Paragraph(nz(e.startDate()) + " – " + nz(e.endDate()), s.muted());
                p.setSpacingAfter(6);
                out.accept(p);
            }
        }
        if (withSkills && r.skills() != null && !r.skills().isEmpty()) {
            section(out, s, "SKILLS");
            out.accept(new Paragraph(String.join(", ", r.skills()), s.body()));
        }
    }

    private void section(Consumer<Element> out, Style s, String title) {
        Paragraph p = new Paragraph(title, s.head());
        p.setSpacingBefore(10);
        p.setSpacingAfter(s.rule() ? 0 : 4);
        if (s.centered() && s.rule()) p.setAlignment(Element.ALIGN_CENTER);
        out.accept(p);
        if (s.rule()) {
            LineSeparator line = new LineSeparator(0.5f, 100, Color.LIGHT_GRAY, Element.ALIGN_CENTER, -2);
            out.accept(new Chunk(line));
            Paragraph sp = new Paragraph(" ", new Font(Font.HELVETICA, 4));
            out.accept(sp);
        }
    }

    private static Color pick(Color custom, Color fallback) { return custom != null ? custom : fallback; }

    private static String contact(ResumeDto r) {
        return String.join("  |  ", Stream.of(r.email(), r.phone(), r.location()).filter(PdfService::has).toList());
    }
    private static boolean has(String s) { return s != null && !s.isBlank(); }
    private static String nz(String s) { return s == null ? "" : s; }
}
