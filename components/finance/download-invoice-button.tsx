"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format-date";

// Academy letterhead (public/brand/letterhead.jpg, A4). Content goes in the
// clear band between the gold header rule (~52 mm) and the footer (~271 mm).
const LETTERHEAD = "/brand/letterhead.jpg";
const NAVY: [number, number, number] = [11, 31, 63];
const GOLD: [number, number, number] = [192, 154, 91];
const MUTED: [number, number, number] = [110, 110, 110];

async function loadLetterhead(): Promise<string | null> {
  try {
    const blob = await (await fetch(LETTERHEAD)).blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function DownloadInvoiceButton({
  studentName,
  period,
  amount,
  paidAt,
  invoiceId,
}: {
  studentName: string;
  period: string;
  amount: number;
  paidAt: string | null;
  invoiceId: string;
}) {
  const [isBusy, setIsBusy] = useState(false);

  async function handleDownload() {
    setIsBusy(true);
    try {
      const [{ jsPDF }, letterhead] = await Promise.all([import("jspdf"), loadLetterhead()]);
      const doc = new jsPDF({ unit: "mm", format: "a4" });
      if (letterhead) doc.addImage(letterhead, "JPEG", 0, 0, 210, 297);

      const receiptNo = `MQ-R-${invoiceId.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
      const issued = formatDate(new Date().toISOString());

      // Title and receipt number.
      doc.setFont("helvetica", "bold");
      doc.setFontSize(20);
      doc.setTextColor(...NAVY);
      doc.text("PAYMENT RECEIPT", 20, 72);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(...MUTED);
      doc.text(`Receipt No: ${receiptNo}`, 190, 66, { align: "right" });
      doc.text(`Issued: ${issued}`, 190, 72, { align: "right" });

      // Details table.
      const rows: [string, string][] = [
        ["Student", studentName],
        ["For", period === "registration" ? "Registration fee" : `Monthly fee - ${period}`],
        ["Payment status", "Paid in full"],
        ["Paid on", paidAt ? formatDate(paidAt) : "-"],
      ];
      let y = 90;
      doc.setFontSize(11);
      for (const [label, value] of rows) {
        doc.setFont("helvetica", "normal");
        doc.setTextColor(...MUTED);
        doc.text(label, 20, y);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(...NAVY);
        doc.text(value, 75, y);
        doc.setDrawColor(225, 225, 225);
        doc.line(20, y + 4, 190, y + 4);
        y += 12;
      }

      // Amount, highlighted.
      y += 6;
      doc.setFillColor(...NAVY);
      doc.roundedRect(20, y, 170, 20, 2, 2, "F");
      doc.setFont("helvetica", "normal");
      doc.setFontSize(11);
      doc.setTextColor(255, 255, 255);
      doc.text("Amount received", 28, y + 12.5);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text(`${amount.toFixed(2)} SAR`, 182, y + 13, { align: "right" });
      doc.setDrawColor(...GOLD);
      doc.setLineWidth(0.8);
      doc.line(20, y + 20, 190, y + 20);
      doc.setLineWidth(0.2);

      // Closing note, above the footer band.
      doc.setFont("helvetica", "italic");
      doc.setFontSize(11);
      doc.setTextColor(...NAVY);
      doc.text("Thank you. JazakAllahu khairan.", 20, 240);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...MUTED);
      doc.text("This is a computer-generated receipt and does not require a signature.", 20, 247);

      doc.save(`receipt-${studentName.replace(/\s+/g, "-").toLowerCase()}-${period}.pdf`);
    } catch {
      toast.error("Could not create the receipt. Please try again.");
    } finally {
      setIsBusy(false);
    }
  }

  return (
    <Button type="button" size="sm" variant="outline" onClick={handleDownload} disabled={isBusy}>
      <Download className="size-3.5" />
      {isBusy ? "..." : "PDF"}
    </Button>
  );
}
