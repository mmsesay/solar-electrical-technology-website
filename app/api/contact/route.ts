import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { company } from "@/lib/site-data";

type ContactPayload = {
  fullName: string;
  phone: string;
  email: string;
  serviceInterest: string;
  details: string;
};

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidPayload(payload: ContactPayload): boolean {
  return (
    payload.fullName.trim().length >= 2 &&
    payload.phone.trim().length >= 5 &&
    payload.email.includes("@") &&
    payload.serviceInterest.trim().length > 0 &&
    payload.details.trim().length >= 10
  );
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    if (!isValidPayload(body)) {
      return NextResponse.json(
        { message: "Please complete all required fields correctly." },
        { status: 400 },
      );
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const fromEmail = process.env.CONTACT_FROM_EMAIL || user;
    const toEmail = process.env.CONTACT_TO_EMAIL || company.email;

    if (!host || !user || !pass || !fromEmail || !toEmail || Number.isNaN(port)) {
      return NextResponse.json(
        {
          message:
            "Email service is not configured yet. Please set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL.",
        },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE === "true" || port === 465,
      auth: { user, pass },
    });

    const submittedAt = new Date().toISOString();
    const safeName = escapeHtml(body.fullName);
    const safePhone = escapeHtml(body.phone);
    const safeEmail = escapeHtml(body.email);
    const safeInterest = escapeHtml(body.serviceInterest);
    const safeDetails = escapeHtml(body.details).replace(/\n/g, "<br/>");

    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: body.email,
      subject: `New website inquiry: ${body.serviceInterest}`,
      text: [
        `Full name: ${body.fullName}`,
        `Phone: ${body.phone}`,
        `Email: ${body.email}`,
        `Service interest: ${body.serviceInterest}`,
        `Submitted at: ${submittedAt}`,
        "",
        "Project details:",
        body.details,
      ].join("\n"),
      html: `
        <h2>New Website Inquiry</h2>
        <p><strong>Full name:</strong> ${safeName}</p>
        <p><strong>Phone:</strong> ${safePhone}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Service interest:</strong> ${safeInterest}</p>
        <p><strong>Submitted at:</strong> ${submittedAt}</p>
        <hr />
        <p><strong>Project details:</strong></p>
        <p>${safeDetails}</p>
      `,
    });

    return NextResponse.json(
      { message: "Inquiry received successfully." },
      { status: 200 },
    );
  } catch (error) {
    console.error("Contact form send error", error);
    return NextResponse.json(
      { message: "Unable to process request at this time." },
      { status: 500 },
    );
  }
}
