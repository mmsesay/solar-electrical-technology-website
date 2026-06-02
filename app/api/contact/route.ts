import { NextResponse } from "next/server";

type ContactPayload = {
  fullName: string;
  phone: string;
  email: string;
  serviceInterest: string;
  details: string;
};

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

    // Placeholder: Nodemailer integration can be added here once SMTP config is ready.
    console.info("New contact inquiry received", {
      ...body,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json(
      { message: "Inquiry received successfully." },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { message: "Unable to process request at this time." },
      { status: 500 },
    );
  }
}
