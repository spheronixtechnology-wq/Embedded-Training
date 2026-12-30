import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { sendEnquiryEmails } from "@/lib/mailer";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const organization = typeof body?.organization === "string" ? body.organization.trim() : "";
    const topic = typeof body?.topic === "string" ? body.topic.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const source = typeof body?.source === "string" ? body.source.trim() : "general";

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (phone.length > 0 && phone.length < 8) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }
    if (message.length < 10) {
      return NextResponse.json(
        { error: "Please enter at least 10 characters in your message." },
        { status: 400 }
      );
    }

    const db = await getDb();
    const result = await db.collection("enquiries").insertOne({
      name,
      email,
      phone,
      organization,
      topic: topic || "General Enquiry",
      message,
      source,
      status: "new",
      createdAt: new Date(),
    });

    const enquiryId = result.insertedId.toString();

    let emailResult: { sent: boolean; reason?: string } = { sent: false };
    try {
      emailResult = await sendEnquiryEmails({
        name,
        email,
        phone,
        organization,
        topic,
        message,
        source,
        enquiryId,
      });
    } catch (mailError) {
      console.error("Email send error (record already saved):", mailError);
      emailResult = { sent: false, reason: "Email delivery failed; enquiry was saved." };
    }

    return NextResponse.json(
      {
        ok: true,
        id: enquiryId,
        emailSent: emailResult.sent,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/enquiries error:", error);
    return NextResponse.json(
      { error: "Could not save your enquiry right now. Please try again or email support@spheronixtechnology.in." },
      { status: 500 }
    );
  }
}

