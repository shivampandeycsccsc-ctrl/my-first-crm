import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { to, message, apiKey } = await request.json()

    if (!apiKey) {
      return NextResponse.json({ error: "API key is required" }, { status: 400 })
    }

    // Simulate Gupshup API call
    console.log("Sending SMS via Gupshup:", { to, message })

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1200))

    return NextResponse.json({
      success: true,
      message: "SMS sent successfully via Gupshup",
      provider: "gupshup",
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: "Internal server error",
      },
      { status: 500 },
    )
  }
}
