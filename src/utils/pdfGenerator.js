import jsPDF from "jspdf";
import "jspdf-autotable";

export function generatePDF(country, checkedItems = {}) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  let y = 20;

  // Title
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text(`${country.name} — Citizenship Pathway Guide`, pageWidth / 2, y, { align: "center" });
  y += 10;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100);
  doc.text("Moving from the United States", pageWidth / 2, y, { align: "center" });
  y += 5;
  doc.text(`Generated on ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`, pageWidth / 2, y, { align: "center" });
  y += 12;

  // Overview box
  doc.setDrawColor(180);
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(14, y, pageWidth - 28, 38, 3, 3, "FD");

  doc.setFontSize(11);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30);
  y += 8;
  doc.text("Overview", 20, y);
  y += 6;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(60);

  const summaryLines = doc.splitTextToSize(country.summary, pageWidth - 44);
  doc.text(summaryLines, 20, y);
  y += summaryLines.length * 4 + 4;

  doc.setFontSize(9);
  doc.text(`Timeline: ${country.timeline}    |    Est. Cost: ${country.costEstimate}    |    Language: ${country.language}    |    Dual Citizenship: ${country.dualCitizenship ? "Allowed" : "Not Allowed"}`, 20, y);
  y += 14;

  // Pathways
  country.pathways.forEach((pathway, pathIdx) => {
    if (y > 250) {
      doc.addPage();
      y = 20;
    }

    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(30);
    doc.text(`Pathway ${pathIdx + 1}: ${pathway.name}`, 14, y);
    y += 6;

    doc.setFontSize(9);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(100);
    doc.text(`Timeline: ${pathway.timeline}`, 14, y);
    y += 5;

    doc.setFont("helvetica", "normal");
    doc.setTextColor(60);
    const descLines = doc.splitTextToSize(pathway.description, pageWidth - 28);
    doc.text(descLines, 14, y);
    y += descLines.length * 4 + 4;

    // Steps table
    const stepsData = pathway.steps.map((step, i) => [
      `${i + 1}`,
      step,
    ]);

    doc.autoTable({
      startY: y,
      head: [["#", "Step"]],
      body: stepsData,
      margin: { left: 14, right: 14 },
      styles: {
        fontSize: 8.5,
        cellPadding: 3,
        lineColor: [220, 220, 220],
        lineWidth: 0.3,
      },
      headStyles: {
        fillColor: [37, 99, 235],
        textColor: 255,
        fontStyle: "bold",
        fontSize: 9,
      },
      columnStyles: {
        0: { cellWidth: 12, halign: "center", fontStyle: "bold" },
        1: { cellWidth: "auto" },
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
    });

    y = doc.lastAutoTable.finalY + 12;
  });

  // Checklist section
  if (y > 220) {
    doc.addPage();
    y = 20;
  }

  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30);
  doc.text("Pre-Move Checklist", 14, y);
  y += 4;

  const checkedCount = Object.values(checkedItems).filter(Boolean).length;
  const totalCount = country.preMoveChecklist.length;

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100);
  doc.text(`${checkedCount} of ${totalCount} items completed`, 14, y + 4);
  y += 10;

  // Group by category
  const categories = [...new Set(country.preMoveChecklist.map((item) => item.category))];

  categories.forEach((category) => {
    if (y > 260) {
      doc.addPage();
      y = 20;
    }

    const categoryItems = country.preMoveChecklist
      .map((item, index) => ({ ...item, originalIndex: index }))
      .filter((item) => item.category === category);

    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.setTextColor(50);
    doc.text(category.toUpperCase(), 14, y);
    y += 6;

    categoryItems.forEach((item) => {
      if (y > 275) {
        doc.addPage();
        y = 20;
      }

      const isChecked = !!checkedItems[item.originalIndex];

      // Checkbox
      doc.setDrawColor(150);
      doc.setLineWidth(0.4);
      doc.rect(16, y - 3.2, 4, 4);

      if (isChecked) {
        doc.setFillColor(37, 99, 235);
        doc.rect(16, y - 3.2, 4, 4, "F");
        doc.setDrawColor(255);
        doc.setLineWidth(0.6);
        doc.line(17, y - 0.8, 18, y + 0.2);
        doc.line(18, y + 0.2, 19.5, y - 2.2);
      }

      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(isChecked ? 150 : 40);

      const taskLines = doc.splitTextToSize(item.task, pageWidth - 42);
      doc.text(taskLines, 24, y);
      y += taskLines.length * 4 + 3;
    });

    y += 3;
  });

  // Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(
      `Citizenship Pathways — ${country.name} | Page ${i} of ${pageCount} | For informational purposes only`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: "center" }
    );
  }

  doc.save(`${country.name.toLowerCase()}-citizenship-pathway.pdf`);
}
