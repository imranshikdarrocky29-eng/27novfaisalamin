import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TARGET_DOCTOR_EMAIL = process.env.CLINIC_NOTIFICATION_EMAIL || 'dr.faisalamin2025@gmail.com';

interface BookingEmailPayload {
  referenceCode: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  patientAge: number;
  patientGender: string;
  date: string;
  timeSlot: string;
  chamberName: string;
  chamberAddress?: string;
  chamberRoom?: string;
  consultationType: string;
  chiefComplaint: string;
  painDuration: string;
  priority: string;
  hasPreviousScans: boolean;
}

function escapeHtml(text: string): string {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildBookingEmailHtml(b: BookingEmailPayload): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
      <div style="background: linear-gradient(135deg, #0f766e, #0284c7); color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 18px;">New Chamber Consultation Booking</h2>
        <p style="margin: 4px 0 0; font-size: 13px; opacity: 0.9;">
          Assistant Professor Dr. Faisal Amin Ahmed · BMDC Reg: A-48557
        </p>
      </div>
      <div style="padding: 24px; background: #ffffff; color: #0f172a; font-size: 14px; line-height: 1.6;">
        <p style="margin-top: 0;"><strong>Booking Reference:</strong> ${escapeHtml(b.referenceCode)}</p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
          <tr><td style="padding: 8px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Patient Name</td><td style="padding: 8px; border-bottom: 1px solid #f1f5f9;"><strong>${escapeHtml(b.patientName)}</strong> (${escapeHtml(String(b.patientAge))} yrs, ${escapeHtml(b.patientGender)})</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Phone Number</td><td style="padding: 8px; border-bottom: 1px solid #f1f5f9;"><strong>${escapeHtml(b.patientPhone)}</strong></td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Patient Email</td><td style="padding: 8px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(b.patientEmail)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Chamber Location</td><td style="padding: 8px; border-bottom: 1px solid #f1f5f9;"><strong>${escapeHtml(b.chamberName)}</strong>${b.chamberRoom ? ` (${escapeHtml(b.chamberRoom)})` : ''}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Date &amp; Time Slot</td><td style="padding: 8px; border-bottom: 1px solid #f1f5f9;"><strong style="color: #0284c7;">${escapeHtml(b.date)} at ${escapeHtml(b.timeSlot)}</strong></td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Specialty / Service</td><td style="padding: 8px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(b.consultationType)}</td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Pain Duration &amp; Priority</td><td style="padding: 8px; border-bottom: 1px solid #f1f5f9;">${escapeHtml(b.painDuration)} · <strong>${escapeHtml(b.priority.toUpperCase())}</strong></td></tr>
          <tr><td style="padding: 8px; border-bottom: 1px solid #f1f5f9; color: #64748b;">Prior MRI/X-Ray Scans</td><td style="padding: 8px; border-bottom: 1px solid #f1f5f9;">${b.hasPreviousScans ? 'Yes, bringing scan films' : 'No prior scans reported'}</td></tr>
          <tr><td style="padding: 8px; color: #64748b;">Chief Complaint</td><td style="padding: 8px;">${escapeHtml(b.chiefComplaint)}</td></tr>
        </table>
      </div>
    </div>
  `;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/email/status', (_req, res) => {
    const hasResend = Boolean(process.env.RESEND_API_KEY);
    res.json({
      configured: hasResend,
      provider: hasResend ? 'resend' : 'formsubmit-fallback',
      targetEmail: TARGET_DOCTOR_EMAIL
    });
  });

  app.post('/api/bookings/send-email', async (req, res) => {
    const body = req.body as BookingEmailPayload;
    if (!body || !body.patientName || !body.patientPhone || !body.date || !body.timeSlot) {
      res.status(400).json({ ok: false, error: 'Missing required booking fields.' });
      return;
    }

    const subject = `New Consultation Booking [${body.referenceCode}] - ${body.patientName} (${body.date} ${body.timeSlot})`;
    const resendApiKey = process.env.RESEND_API_KEY;
    const resendFromEmail = process.env.RESEND_FROM_EMAIL || 'Dr. Faisal Clinic Desk <onboarding@resend.dev>';
    const appOrigin = process.env.APP_URL || `http://localhost:${PORT}`;

    // 1. Try Resend API if configured
    if (resendApiKey) {
      try {
        const resendResp = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: resendFromEmail,
            to: [TARGET_DOCTOR_EMAIL],
            reply_to: body.patientEmail || undefined,
            subject,
            html: buildBookingEmailHtml(body)
          })
        });

        if (resendResp.ok) {
          res.json({
            ok: true,
            delivered: true,
            provider: 'resend',
            targetEmail: TARGET_DOCTOR_EMAIL,
            message: `Confirmation dispatched directly to ${TARGET_DOCTOR_EMAIL} via Resend`
          });
          return;
        } else {
          const errText = await resendResp.text().catch(() => '');
          console.error('Resend API dispatch failed:', resendResp.status, errText);
        }
      } catch (err) {
        console.error('Resend dispatch error:', err);
      }
    }

    // 2. Try FormSubmit.co AJAX endpoint forwarding directly to dr.faisalamin2025@gmail.com
    try {
      const fsResp = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(TARGET_DOCTOR_EMAIL)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          Referer: appOrigin,
          Origin: appOrigin
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          _captcha: 'false',
          _replyto: body.patientEmail || TARGET_DOCTOR_EMAIL,
          Reference: body.referenceCode,
          Doctor: 'Assistant Professor Dr. Faisal Amin Ahmed (BMDC Reg: A-48557)',
          Patient_Name: body.patientName,
          Age_Gender: `${body.patientAge} yrs / ${body.patientGender}`,
          Phone: body.patientPhone,
          Patient_Email: body.patientEmail,
          Chamber: `${body.chamberName}${body.chamberRoom ? ` (${body.chamberRoom})` : ''}`,
          Appointment_Date: body.date,
          Time_Slot: body.timeSlot,
          Specialty: body.consultationType,
          Pain_Duration: body.painDuration,
          Priority: body.priority,
          Has_Scans: body.hasPreviousScans ? 'Yes' : 'No',
          Chief_Complaint: body.chiefComplaint
        })
      });

      const fsData = await fsResp.json().catch(() => ({}));
      const fsSuccess = fsResp.ok && (fsData?.success === 'true' || fsData?.success === true);

      res.json({
        ok: true,
        delivered: fsSuccess,
        provider: 'formsubmit',
        targetEmail: TARGET_DOCTOR_EMAIL,
        providerMessage: fsData?.message || 'Booking logged and queued for email delivery.',
        message: fsSuccess
          ? `Booking notification sent directly to ${TARGET_DOCTOR_EMAIL}`
          : `Booking confirmed & prepared for ${TARGET_DOCTOR_EMAIL}`
      });
      return;
    } catch (err) {
      console.error('FormSubmit relay error:', err);
      res.json({
        ok: true,
        delivered: false,
        provider: 'local-fallback',
        targetEmail: TARGET_DOCTOR_EMAIL,
        message: `Booking confirmed locally. Use direct email button to send to ${TARGET_DOCTOR_EMAIL}.`
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
