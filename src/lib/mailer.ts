import nodemailer from "nodemailer";

export interface EnquiryEmailPayload {
  name: string;
  email: string;
  phone?: string;
  organization?: string;
  topic?: string;
  message: string;
  source?: string;
  enquiryId: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function sendEnquiryEmails(payload: EnquiryEmailPayload): Promise<{
  sent: boolean;
  reason?: string;
}> {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 465);
  const secure = process.env.SMTP_SECURE !== "false";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.EMAIL_FROM || user;
  const to = process.env.EMAIL_TO || "support@spheronixtechnology.in";

  if (!host || !user || !pass || !from) {
    return {
      sent: false,
      reason: "SMTP credentials (SMTP_USER / SMTP_PASS) are not configured yet.",
    };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safePhone = escapeHtml(payload.phone || "Not provided");
  const safeOrg = escapeHtml(payload.organization || "Not provided");
  const safeTopic = escapeHtml(payload.topic || "General Enquiry");
  const safeSource = escapeHtml(payload.source || "general");
  const safeMessage = escapeHtml(payload.message).replace(/\n/g, "<br />");

  // 1. Admin notification to Spheronix Embedded Academy
  await transporter.sendMail({
    from: `"Spheronix Embedded Academy" <${from}>`,
    to,
    replyTo: payload.email,
    subject: `New ${payload.topic || "Training"} Enquiry — ${payload.name}`,
    html: `
      <div style="font-family: Inter, Arial, sans-serif; color: #0B1B30; max-width: 600px;">
        <h2 style="color: #005BFF; margin-bottom: 12px;">New Website Enquiry</h2>
        <p style="font-size: 14px; color: #526174;">Reference ID: <strong>${escapeHtml(payload.enquiryId)}</strong></p>
        <table style="width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 14px;">
          <tr><td style="padding: 8px; border: 1px solid #DFE6EF; font-weight: bold;">Name</td><td style="padding: 8px; border: 1px solid #DFE6EF;">${safeName}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #DFE6EF; font-weight: bold;">Email</td><td style="padding: 8px; border: 1px solid #DFE6EF;">${safeEmail}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #DFE6EF; font-weight: bold;">Phone</td><td style="padding: 8px; border: 1px solid #DFE6EF;">${safePhone}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #DFE6EF; font-weight: bold;">Organization / College</td><td style="padding: 8px; border: 1px solid #DFE6EF;">${safeOrg}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #DFE6EF; font-weight: bold;">Program / Topic</td><td style="padding: 8px; border: 1px solid #DFE6EF;">${safeTopic}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #DFE6EF; font-weight: bold;">Form Source</td><td style="padding: 8px; border: 1px solid #DFE6EF;">${safeSource}</td></tr>
          <tr><td style="padding: 8px; border: 1px solid #DFE6EF; font-weight: bold;">Message</td><td style="padding: 8px; border: 1px solid #DFE6EF;">${safeMessage}</td></tr>
        </table>
      </div>
    `,
  });

  // 2. Confirmation email to the student / enquirer
  await transporter.sendMail({
    from: `"Spheronix Embedded Academy" <${from}>`,
    to: payload.email,
    subject: "We received your enquiry — Spheronix Embedded Academy",
    html: `
      <div style="font-family: Inter, Arial, sans-serif; color: #0B1B30; max-width: 600px;">
        <div style="background: #020D17; padding: 20px 24px; border-radius: 8px 8px 0 0;">
          <h2 style="color: #FFFFFF; margin: 0;">Spheronix <span style="color: #147BFF;">Embedded Academy</span></h2>
        </div>
        <div style="padding: 24px; border: 1px solid #DFE6EF; border-top: none; border-radius: 0 0 8px 8px;">
          <p style="font-size: 15px;">Hi ${safeName},</p>
          <p style="font-size: 15px; line-height: 1.6; color: #526174;">
            Thank you for reaching out about <strong>${safeTopic}</strong>. Your enquiry has been saved (Reference: <strong>${escapeHtml(payload.enquiryId)}</strong>). Our academic team at Spheronix Technology Pvt. Ltd., Electronic City, Bengaluru will respond shortly.
          </p>
          <p style="font-size: 13px; color: #526174; margin-top: 20px;">
            Need immediate help? Reply directly to this email or write to <a href="mailto:${escapeHtml(to)}" style="color: #005BFF;">${escapeHtml(to)}</a>.
          </p>
        </div>
      </div>
    `,
  });

  return { sent: true };
}

