from pathlib import Path
from typing import Optional

from fpdf import FPDF


OUTPUT_DIR = Path("output/doc")
PUBLIC_DIR = Path("public")
PDF_NAME = "Denys_Levchenko_CV.pdf"


class CVPdf(FPDF):
    def header(self) -> None:
        # Decorative top line for a restrained modern look.
        self.set_draw_color(15, 118, 110)
        self.set_line_width(0.7)
        self.line(15, 12, 195, 12)

    def section_title(self, title: str) -> None:
        self.ln(1.2)
        self.set_font("Helvetica", "B", 11)
        self.set_text_color(15, 118, 110)
        self.cell(0, 6.3, title.upper(), new_x="LMARGIN", new_y="NEXT")
        self.set_draw_color(15, 118, 110)
        self.set_line_width(0.3)
        self.line(self.l_margin, self.get_y(), 55, self.get_y())
        self.ln(1.8)
        self.set_text_color(31, 26, 20)

    def paragraph(self, text: str, line_height: float = 4.8) -> None:
        self.set_font("Helvetica", "", 9.4)
        self.multi_cell(0, line_height, text, new_x="LMARGIN", new_y="NEXT")
        self.ln(0.4)

    def bullet(self, text: str) -> None:
        self.set_font("Helvetica", "", 9.2)
        self.multi_cell(0, 4.7, f"- {text}", new_x="LMARGIN", new_y="NEXT")

    def skill_grid(self, groups: list[tuple[str, str]]) -> None:
        for label, value in groups:
            self.set_font("Helvetica", "B", 9.4)
            self.set_text_color(31, 26, 20)
            self.cell(0, 4.8, f"{label}:", new_x="LMARGIN", new_y="NEXT")
            self.set_font("Helvetica", "", 9.1)
            self.set_text_color(93, 83, 72)
            self.multi_cell(0, 4.7, value, new_x="LMARGIN", new_y="NEXT")
        self.ln(0.5)

    def project_block(
        self,
        title: str,
        details: str,
        bullets: list[str],
        tech: str,
        links: Optional[str] = None,
    ) -> None:
        self.set_font("Helvetica", "B", 9.8)
        self.set_text_color(31, 26, 20)
        self.multi_cell(0, 4.9, title, new_x="LMARGIN", new_y="NEXT")
        self.set_font("Helvetica", "", 9.1)
        self.set_text_color(93, 83, 72)
        self.multi_cell(0, 4.7, details, new_x="LMARGIN", new_y="NEXT")
        self.ln(0.1)
        for bullet in bullets:
            self.bullet(bullet)
        self.set_font("Helvetica", "I", 8.7)
        self.set_text_color(93, 83, 72)
        self.multi_cell(0, 4.4, f"Tech: {tech}", new_x="LMARGIN", new_y="NEXT")
        if links:
            self.multi_cell(0, 4.2, f"Links: {links}", new_x="LMARGIN", new_y="NEXT")
        self.ln(1.1)


def build_pdf() -> tuple[Path, int]:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

    pdf = CVPdf("P", "mm", "A4")
    pdf.set_auto_page_break(auto=True, margin=12)
    pdf.set_margins(14, 14, 14)
    pdf.add_page()

    # Header
    pdf.set_text_color(31, 26, 20)
    pdf.set_font("Helvetica", "B", 19)
    pdf.cell(0, 9.5, "Denys Levchenko", new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("Helvetica", "B", 10.2)
    pdf.set_text_color(15, 118, 110)
    pdf.cell(
        0,
        5.6,
        "Frontend Developer",
        new_x="LMARGIN",
        new_y="NEXT",
    )
    pdf.set_font("Helvetica", "", 8.9)
    pdf.set_text_color(93, 83, 72)
    pdf.multi_cell(
        0,
        4.6,
        "Email: levchenkoden02@gmail.com | GitHub: github.com/gitdenlev | "
        "Location: Ukraine",
        new_x="LMARGIN",
        new_y="NEXT",
    )
    pdf.ln(0.6)

    # Summary
    pdf.section_title("Summary")
    pdf.paragraph(
        "Frontend Developer with 6 months of commercial experience and 4 years in programming. "
        "I build product interfaces with React, Next.js, and Vue, connect them to REST APIs, "
        "and keep component architecture clean and reusable. On the backend I work with NestJS, "
        "PostgreSQL, and Docker when the project requires it."
    )

    # Education
    pdf.section_title("Education")
    pdf.paragraph(
        "National University Zaporizhzhia Polytechnic - Bachelor's in Information Security | 2022 - 2026"
    )

    # Skills
    pdf.section_title("Core Skills")
    pdf.skill_grid(
        [
            ("Frontend", "React, Next.js, Vue, Nuxt, TypeScript, Tailwind"),
            ("Backend", "Node.js, NestJS, PostgreSQL, Prisma"),
            ("Tools", "Docker, Git"),
            ("Architecture", "Microservices, REST API, TCP"),
        ]
    )

    # Experience
    pdf.section_title("Commercial Experience")
    pdf.project_block(
        "Health360 | Frontend Developer | Team Project",
        "Mental health platform for booking psychologist consultations.",
        [
            "Developed interactive booking system UI for users scheduling psychologist consultations with timezone support.",
            "Implemented API-driven appointment flows and reduced booking drop-off by ~22% via clearer multi-step UX.",
            "Optimized key pages and improved average booking page load from ~2.8s to ~1.6s.",
        ],
        "Nuxt.js, TypeScript, TailwindCSS, Pinia",
    )

    pdf.project_block(
        "Healink | Fullstack Developer | Team Project",
        "Commercial CRM for a US clinic (admin and doctor workflows).",
        [
            "Developed admin and doctor dashboard components for scheduling, patient data, and operational workflows.",
            "Built microservice-based integrations with TCP communication across service boundaries.",
            "Reduced API response time by ~30% and improved key page load from ~3s to ~1.5s via caching and query optimization.",
        ],
        "Next.js, NestJS, TailwindCSS, Docker, Microservices, TCP",
    )

    # Selected projects
    pdf.section_title("Selected Personal Projects")
    pdf.project_block(
        "Baza Cloud Storage | Fullstack Pet Project",
        "Google Drive-inspired storage platform using MinIO.",
        [
            "Designed and built end-to-end file storage architecture with metadata separation in PostgreSQL.",
            "Implemented secure upload system using pre-signed URLs with MinIO and chunked uploads for large files.",
            "Improved large-file upload reliability by ~35% under unstable network conditions.",
        ],
        "Next.js, NestJS, MinIO, PostgreSQL, PrismaORM, TailwindCSS, Docker",
        "GitHub: github.com/gitdenlev",
    )

    pdf.set_font("Helvetica", "B", 9.8)
    pdf.set_text_color(31, 26, 20)
    pdf.multi_cell(
        0,
        4.9,
        "Website Scrapper | Fullstack Pet Project",
        new_x="LMARGIN",
        new_y="NEXT",
    )
    pdf.set_font("Helvetica", "", 9.1)
    pdf.set_text_color(93, 83, 72)
    pdf.multi_cell(
        0,
        4.6,
        "Marketplace aggregation platform for Ukraine focused on comparing prices across top categories.",
        new_x="LMARGIN",
        new_y="NEXT",
    )
    pdf.bullet(
        "Implemented scraping system with Puppeteer and Cheerio to aggregate data across 5 marketplace categories."
    )
    pdf.bullet(
        "Developed filtering and sorting engine that reduced manual product comparison time by ~60%."
    )
    pdf.set_font("Helvetica", "I", 8.7)
    pdf.multi_cell(
        0,
        4.3,
        "Tech: Next.js, NestJS, PrismaORM, Docker, Nest Cache, TanStack Query",
        new_x="LMARGIN",
        new_y="NEXT",
    )
    pdf.multi_cell(
        0,
        4.2,
        "Links: GitHub: github.com/gitdenlev",
        new_x="LMARGIN",
        new_y="NEXT",
    )

    output_path = OUTPUT_DIR / PDF_NAME
    public_path = PUBLIC_DIR / PDF_NAME
    pages = pdf.page_no()
    pdf.output(str(output_path))
    public_path.write_bytes(output_path.read_bytes())
    return output_path, pages


if __name__ == "__main__":
    path, pages = build_pdf()
    print(f"Generated: {path} (pages: {pages})")
