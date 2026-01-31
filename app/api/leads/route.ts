import { type NextRequest, NextResponse } from "next/server"

// Mock database
const leads = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 (555) 123-4567",
    company: "Acme Corp",
    status: "new",
    source: "website",
    value: "$5,000",
    lastContact: "2024-01-15",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1 (555) 987-6543",
    company: "Tech Solutions",
    status: "qualified",
    source: "referral",
    value: "$12,000",
    lastContact: "2024-01-14",
    createdAt: new Date().toISOString(),
  },
]

export async function GET() {
  return NextResponse.json({ leads })
}

export async function POST(request: NextRequest) {
  try {
    const leadData = await request.json()

    const newLead = {
      id: leads.length + 1,
      ...leadData,
      createdAt: new Date().toISOString(),
      lastContact: new Date().toISOString().split("T")[0],
    }

    leads.push(newLead)

    return NextResponse.json({
      success: true,
      lead: newLead,
      message: "Lead created successfully",
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to create lead",
      },
      { status: 500 },
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, ...updateData } = await request.json()

    const leadIndex = leads.findIndex((lead) => lead.id === id)
    if (leadIndex === -1) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 })
    }

    leads[leadIndex] = { ...leads[leadIndex], ...updateData }

    return NextResponse.json({
      success: true,
      lead: leads[leadIndex],
      message: "Lead updated successfully",
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update lead",
      },
      { status: 500 },
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json()

    const leadIndex = leads.findIndex((lead) => lead.id === id)
    if (leadIndex === -1) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 })
    }

    leads.splice(leadIndex, 1)

    return NextResponse.json({
      success: true,
      message: "Lead deleted successfully",
    })
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to delete lead",
      },
      { status: 500 },
    )
  }
}
