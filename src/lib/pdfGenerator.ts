import { jsPDF } from 'jspdf';
import type { CertificateRecord, RegistrationRecord, SiteConfig } from '@/types/avian';
import { BRAND_ASSETS } from '@/config/site';
import { generatePassQrDataUrl } from '@/lib/qr';

async function loadImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function downloadDigitalPassPdf(
  registration: RegistrationRecord,
  config: SiteConfig
): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a5' });
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();

  // Obsidian background
  doc.setFillColor(8, 5, 5);
  doc.rect(0, 0, w, h, 'F');

  // Subtle crimson radial accent bar at top
  doc.setFillColor(56, 6, 6);
  doc.rect(0, 0, w, 46, 'F');

  // Engraved Gold outer & inner border
  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(0.7);
  doc.rect(6, 6, w - 12, h - 12);
  doc.setDrawColor(166, 124, 50);
  doc.setLineWidth(0.25);
  doc.rect(9, 9, w - 18, h - 18);

  // Official AVIAN 2027 Crest (untouched)
  const crestData = await loadImageAsDataUrl(BRAND_ASSETS.avianCrest);
  if (crestData) {
    doc.addImage(crestData, 'PNG', w / 2 - 14, 12, 28, 28);
  }

  // Header Typography
  doc.setTextColor(212, 175, 55);
  doc.setFont('times', 'bold');
  doc.setFontSize(8);
  doc.text('ANNAI VAILANKANNI ARTS AND SCIENCE COLLEGE, THANJAVUR', w / 2, 44, { align: 'center' });

  doc.setTextColor(245, 220, 155);
  doc.setFontSize(17);
  doc.text('AVIAN 2027 — ROYAL EVENT PASS', w / 2, 53, { align: 'center' });

  doc.setDrawColor(166, 124, 50);
  doc.line(22, 57, w - 22, 57);

  // Registration ID Pill
  doc.setFillColor(18, 11, 11);
  doc.setDrawColor(212, 175, 55);
  doc.rect(28, 62, w - 56, 13, 'FD');
  doc.setTextColor(212, 175, 55);
  doc.setFontSize(13);
  doc.text(registration.registration_code, w / 2, 70.5, { align: 'center' });

  // Participant Details
  let y = 86;
  const label = (key: string, val: string) => {
    doc.setTextColor(184, 172, 155);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text(key.toUpperCase(), 16, y);
    doc.setTextColor(238, 229, 213);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text(val || '—', 16, y + 5);
    y += 13;
  };

  label('Delegate Name', registration.participant_name);
  label('Institution', registration.college_name);
  label('Status', `${registration.status.replace('_', ' ').toUpperCase()}  |  PAYMENT: ${registration.payment_status.replace('_', ' ').toUpperCase()}`);
  label(
    'Event Date',
    config.event_date ? new Date(config.event_date).toLocaleDateString('en-IN', { dateStyle: 'long' }) : 'To Be Announced'
  );

  // Registered Events
  doc.setTextColor(184, 172, 155);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.text('REGISTERED COMPETITIONS', 16, y);
  doc.setTextColor(245, 220, 155);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  const eventsText = registration.event_titles.join('  •  ') || 'General Delegate';
  const wrapped = doc.splitTextToSize(eventsText, w - 70);
  doc.text(wrapped, 16, y + 5);

  // Secure Verification QR Code
  const qrDataUrl = await generatePassQrDataUrl(registration.verification_token);
  doc.setFillColor(238, 229, 213);
  doc.rect(w - 48, 134, 34, 34, 'F');
  doc.addImage(qrDataUrl, 'PNG', w - 47, 135, 32, 32);

  doc.setTextColor(184, 172, 155);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.text('SCAN FOR VERIFICATION', w - 31, 173, { align: 'center' });

  // Footer
  doc.setDrawColor(166, 124, 50);
  doc.line(16, h - 22, w - 16, h - 22);
  doc.setTextColor(184, 172, 155);
  doc.setFontSize(7);
  doc.text('Bring this Digital Event Pass along with your valid College ID Card.', w / 2, h - 16, { align: 'center' });
  doc.text('Bishop Sundaram Campus, Pudukkottai Road, Thanjavur — 613007', w / 2, h - 11.5, { align: 'center' });

  doc.save(`AVIAN-2027-Pass-${registration.registration_code}.pdf`);
}

export async function downloadCertificatePdf(cert: CertificateRecord): Promise<void> {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();

  doc.setFillColor(8, 5, 5);
  doc.rect(0, 0, w, h, 'F');

  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(1.2);
  doc.rect(10, 10, w - 20, h - 20);
  doc.setDrawColor(166, 124, 50);
  doc.setLineWidth(0.35);
  doc.rect(14, 14, w - 28, h - 28);

  const crestData = await loadImageAsDataUrl(BRAND_ASSETS.avianCrest);
  if (crestData) {
    doc.addImage(crestData, 'PNG', w / 2 - 15, 20, 30, 30);
  }

  doc.setTextColor(212, 175, 55);
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.text('ANNAI VAILANKANNI ARTS AND SCIENCE COLLEGE, THANJAVUR', w / 2, 58, { align: 'center' });
  doc.setFontSize(10);
  doc.setTextColor(184, 172, 155);
  doc.text('DEPARTMENT OF MANAGEMENT STUDIES · AVIAN 2027', w / 2, 65, { align: 'center' });

  doc.setTextColor(245, 220, 155);
  doc.setFontSize(28);
  const titleMap: Record<CertificateRecord['certificate_type'], string> = {
    participation: 'CERTIFICATE OF PARTICIPATION',
    winner: 'CERTIFICATE OF SUPREME VICTORY',
    runner_up: 'CERTIFICATE OF DISTINCTION',
    merit: 'CERTIFICATE OF MERIT',
  };
  doc.text(titleMap[cert.certificate_type], w / 2, 84, { align: 'center' });

  doc.setTextColor(238, 229, 213);
  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.text('This royal seal is proudly conferred upon', w / 2, 100, { align: 'center' });

  doc.setTextColor(212, 175, 55);
  doc.setFont('times', 'bold');
  doc.setFontSize(26);
  doc.text(cert.recipient_name, w / 2, 116, { align: 'center' });

  doc.setTextColor(238, 229, 213);
  doc.setFont('times', 'normal');
  doc.setFontSize(13);
  const body = `of ${cert.college_name} for outstanding participation in ${cert.event_title} at AVIAN 2027 — Intercollegiate Management Meet.`;
  const wrapped = doc.splitTextToSize(body, w - 80);
  doc.text(wrapped, w / 2, 132, { align: 'center' });

  doc.setDrawColor(166, 124, 50);
  doc.line(42, 172, 102, 172);
  doc.line(w - 102, 172, w - 42, 172);
  doc.setFontSize(9);
  doc.setTextColor(184, 172, 155);
  doc.text('Head of Department', 72, 178, { align: 'center' });
  doc.text('Principal', w - 72, 178, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Certificate Verification ID: ${cert.certificate_code}  |  Registration ID: ${cert.registration_code}`, w / 2, h - 18, {
    align: 'center',
  });

  doc.save(`AVIAN-2027-Certificate-${cert.certificate_code}.pdf`);
}
