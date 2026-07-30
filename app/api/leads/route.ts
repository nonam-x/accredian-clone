import { NextRequest, NextResponse } from 'next/server';
import { saveLead } from '@/lib/file-storage';
import { CreateLeadInput } from '@/types/lead';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    let body: Partial<CreateLeadInput>;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed.',
        },
        { status: 400 }
      );
    }

    const { fullName, email, phone, company, message } = body;

    // Validate presence and type of required fields
    if (
      !fullName ||
      typeof fullName !== 'string' ||
      !fullName.trim() ||
      !email ||
      typeof email !== 'string' ||
      !email.trim() ||
      !phone ||
      typeof phone !== 'string' ||
      !phone.trim() ||
      !message ||
      typeof message !== 'string' ||
      !message.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed.',
        },
        { status: 400 }
      );
    }

    // Validate email format
    if (!EMAIL_REGEX.test(email.trim())) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed.',
        },
        { status: 400 }
      );
    }

    // Save lead to local JSON storage
    await saveLead({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: typeof company === 'string' ? company.trim() : undefined,
      message: message.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Lead submitted successfully.',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error processing lead submission:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error.',
      },
      { status: 500 }
    );
  }
}
