import { NextResponse } from "next/server";

type ContactPayload = {
  botcheck?: string;
  company?: string;
  email?: string;
  message?: string;
  name?: string;
};

function asTrimmedString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;

  if (!accessKey) {
    return NextResponse.json(
      {
        message:
          "Contact form is not configured. Add WEB3FORMS_ACCESS_KEY to .env.local.",
        success: false,
      },
      { status: 500 }
    );
  }

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload.", success: false },
      { status: 400 }
    );
  }

  const name = asTrimmedString(payload.name);
  const email = asTrimmedString(payload.email);
  const company = asTrimmedString(payload.company);
  const message = asTrimmedString(payload.message);
  const botcheck = asTrimmedString(payload.botcheck);

  if (botcheck) {
    return NextResponse.json({ success: true });
  }

  if (!name || !email || !message) {
    return NextResponse.json(
      { message: "Name, email, and message are required.", success: false },
      { status: 400 }
    );
  }

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      access_key: accessKey,
      name,
      email,
      subject: `New Contact Inquiry from ${name}`,
      message: `Organization: ${company || "Not provided"}\n\n${message}`,
      botcheck: "",
    }),
  });

  const raw = await response.text();
  let data: { success?: boolean; message?: string };

  try {
    data = JSON.parse(raw) as { success?: boolean; message?: string };
  } catch {
    return NextResponse.json(
      {
        message:
          "Email service returned an unexpected response. In your Web3Forms dashboard, turn off domain restrictions or add localhost.",
        success: false,
      },
      { status: 502 }
    );
  }

  if (!response.ok || !data.success) {
    return NextResponse.json(
      { message: data.message || "Failed to send message.", success: false },
      { status: response.ok ? 400 : 502 }
    );
  }

  return NextResponse.json({ success: true });
}
