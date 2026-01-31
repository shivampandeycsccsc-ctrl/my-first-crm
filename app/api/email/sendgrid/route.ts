import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { to, subject, message, apiKey } = await request.json()

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 400 })
    }

    // Simulate SendGrid API call
    // In production, you would use the actual SendGrid SDK
    const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        personalizations: [
          {
            to: [{ email: to }],
            subject: subject,
          },
        ],
        from: { email: "noreply@neoncrm.com" },
        content: [
          {
            type: "text/plain",
            value: message,
          },
        ],
      }),
    })

    if (response.ok) {
      return NextResponse.json({
        success: true,
        message: "Email sent successfully via SendGrid",
        provider: "sendgrid",
      })
    } else {
      return NextResponse.json(
        {
          error: "Failed to send email via SendGrid",
        },
        { status: 400 },
      )
    }
  } catch (error) {
    return NextResponse.json(
      {
        error: "Internal server error",
      },
      { status: 500 },
    )
  }
}
