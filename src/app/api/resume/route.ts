import { NextResponse } from "next/server";
import { jsPDF } from "jspdf";

export async function GET() {
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;
  let y = 14;

  // Colors - Monochrome clean theme matching traditional resume
  const black: [number, number, number] = [0, 0, 0];
  const darkGray: [number, number, number] = [40, 40, 40];
  const lineGray: [number, number, number] = [80, 80, 80];

  // Helper: Draw Section Header
  function drawSectionHeader(title: string) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(...black);
    doc.text(title.toUpperCase(), margin, y);
    y += 1.8;
    doc.setDrawColor(...lineGray);
    doc.setLineWidth(0.4);
    doc.line(margin, y, pageWidth - margin, y);
    y += 4.5;
  }

  // Helper: Draw Bullet Item
  function drawBullet(text: string) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...darkGray);
    
    // Hanging indent for bullet
    const bulletChar = "•";
    const bulletWidth = doc.getTextWidth(bulletChar + "  ");
    const lines = doc.splitTextToSize(text, contentWidth - bulletWidth);

    doc.text(bulletChar, margin + 2, y);
    doc.text(lines, margin + 2 + bulletWidth, y);
    y += lines.length * 3.8 + 0.8;
  }

  // --- HEADER ---
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(...black);
  doc.text("VIKASH M", pageWidth / 2, y, { align: "center" });
  y += 5.5;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkGray);
  doc.text(
    "Chennai, India  |  +91-7550249606  |  vikashmohan0310@gmail.com  |  linkedin.com/in/vikash-m-aabb73275  |  github.com/VIKASH-0310",
    pageWidth / 2,
    y,
    { align: "center" }
  );
  y += 3.5;

  // Header bottom line
  doc.setDrawColor(...lineGray);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 4.5;

  // --- PROFILE SUMMARY ---
  drawSectionHeader("PROFILE SUMMARY");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...darkGray);
  const summaryText =
    "Results-driven Data Analyst with a B.Tech in AI & Data Science (CGPA: 8.0) and hands-on experience in Python, SQL, Power BI, and exploratory data analysis. Certified in Data Analytics (Deloitte) and MongoDB, with verified proficiency in transforming raw data into meaningful decision-making tools.";
  const summaryLines = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 3.8 + 4;

  // --- TECHNICAL SKILLS ---
  drawSectionHeader("TECHNICAL SKILLS");
  const skillsData = [
    { label: "Languages & Query:", val: "Python (Pandas, NumPy, Scikit-learn, Matplotlib, Seaborn), SQL, UI, UX, HTML, CSS" },
    { label: "Data Analytics & BI:", val: "Exploratory Data Analysis (EDA), Statistical Analysis, Hypothesis Testing, Power BI, Advanced Excel" },
    { label: "Machine / Deep Lrng:", val: "Scikit-learn, CNN (Keras/TensorFlow), OpenCV, Deep Learning" },
    { label: "Databases & Tools:", val: "SQL, MongoDB, Git, GitHub, Jupyter Notebook, VS Code" },
  ];

  skillsData.forEach((item) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(...black);
    doc.text(item.label, margin, y);
    const labelW = doc.getTextWidth(item.label + " ");

    doc.setFont("helvetica", "normal");
    doc.setTextColor(...darkGray);
    const valLines = doc.splitTextToSize(item.val, contentWidth - labelW);
    doc.text(valLines, margin + labelW, y);
    y += valLines.length * 3.8 + 0.8;
  });
  y += 3;

  // --- PROFESSIONAL INTERNSHIPS ---
  drawSectionHeader("PROFESSIONAL INTERNSHIPS");

  // Internship 1
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...black);
  doc.text("Data Science Intern — Uletkz Solution", margin, y);

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkGray);
  doc.text("June 2025 – July 2025", pageWidth - margin, y, { align: "right" });
  y += 4.2;

  drawBullet("Executed end-to-end workflows on datasets of 10,000+ records, covering data collection, cleaning, and EDA using Python.");
  drawBullet("Built and evaluated 3+ predictive models using Scikit-learn, achieving improved accuracy via hyperparameter tuning.");
  drawBullet("Conducted statistical analysis and hypothesis testing to identify key business drivers, reducing reporting turnaround by ~20%.");
  y += 2;

  // Internship 2
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...black);
  doc.text("Software Development Intern — MSME", margin, y);

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkGray);
  doc.text("July 2024 – August 2024", pageWidth - margin, y, { align: "right" });
  y += 4.2;

  drawBullet("Developed 5+ C++ mini-projects demonstrating Object-Oriented Programming, data structures, and algorithmic problem-solving.");
  drawBullet("Collaborated in a professional environment, following industry code review and documentation best practices.");
  y += 3;

  // --- TECHNICAL PROJECTS ---
  drawSectionHeader("TECHNICAL PROJECTS");

  // Project 1
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...black);
  doc.text("Sales Performance Dashboard (Power BI & Excel)", margin, y);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkGray);
  doc.text("Nov 2025 – Dec 2025", pageWidth - margin, y, { align: "right" });
  y += 4.2;

  drawBullet("Designed an interactive dashboard tracking KPIs (revenue, regional sales, YoY growth) across 5,000+ transaction records.");
  drawBullet("Applied DAX measures to surface trends; dashboard adopted as a weekly tool, optimizing operational decision speed.");
  y += 1.8;

  // Project 2
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...black);
  doc.text("AI-Powered Waste Sorting (Deep Learning - CNN)", margin, y);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkGray);
  doc.text("Nov 2025 – Dec 2025", pageWidth - margin, y, { align: "right" });
  y += 4.2;

  drawBullet("Trained and fine-tuned a CNN model achieving 92% classification accuracy across recyclable and non-recyclable categories.");
  drawBullet("Performed EDA to identify class imbalance; applied data augmentation techniques to maximize model generalization.");
  y += 1.8;

  // Project 3
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...black);
  doc.text("Phishing URL Detection (Go)", margin, y);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkGray);
  doc.text("Jan 2026 – Mar 2026", pageWidth - margin, y, { align: "right" });
  y += 4.2;

  drawBullet("Implemented a pattern-matching heuristic engine in Go that classifies malicious URLs in real time with <50 ms response time.");
  drawBullet("Designed edge-case handling logic that reduced false positives by 25% across a test dataset of 2,000 URLs.");
  y += 1.8;

  // Project 4
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...black);
  doc.text("Face Recognition System (Python, OpenCV)", margin, y);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkGray);
  doc.text("Aug 2025 – Oct 2025", pageWidth - margin, y, { align: "right" });
  y += 4.2;

  drawBullet("Built a real-time face recognition system processing with 95%+ detection accuracy under varying conditions.");
  y += 3;

  // --- EDUCATION ---
  drawSectionHeader("EDUCATION");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...black);
  doc.text("B.Tech in Artificial Intelligence & Data Science", margin, y);

  doc.setFont("helvetica", "italic");
  doc.setFontSize(8.5);
  doc.setTextColor(...darkGray);
  doc.text("Graduated - 2026", pageWidth - margin, y, { align: "right" });
  y += 4.2;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(...darkGray);
  doc.text("S.A. Engineering College, Chennai | CGPA: 8.0/10", margin, y);
  y += 5.5;

  // --- CERTIFICATIONS ---
  drawSectionHeader("CERTIFICATIONS");
  drawBullet("Data Analytics Simulation — Deloitte (2025)");
  drawBullet("MongoDB — Database Fundamentals (2025)");
  drawBullet("C++ Programming — MSME (2024)");

  // Output PDF ArrayBuffer
  const pdfBuffer = Buffer.from(doc.output("arraybuffer"));

  return new NextResponse(pdfBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Vikash_M_Data_Analyst_Resume.pdf"',
      "Cache-Control": "public, max-age=86400",
    },
  });
}
