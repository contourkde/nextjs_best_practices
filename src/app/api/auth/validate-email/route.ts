import { NextResponse } from 'next/server';
import { validateEmailSchema } from '@/features/auth/types/auth.types';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate request body
    const validationResult = validateEmailSchema.safeParse(body);

    if (!validationResult.success) {
      return NextResponse.json(
        {
          success: false,
          message: 'Validation failed',
          errors: validationResult.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { code } = validationResult.data;

    // Mock email validation logic
    // In production, verify code against database
    if (code === '123456') {
      return NextResponse.json({
        success: true,
        message: 'Email verified successfully',
      });
    }

    return NextResponse.json(
      {
        success: false,
        message: 'Invalid verification code',
      },
      { status: 400 }
    );
  } catch (error) {
    console.error('Validate email error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

