import { NextResponse } from 'next/server';
import { forgotPasswordSchema } from '@/features/auth/types/auth.types';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate request body
    const validationResult = forgotPasswordSchema.safeParse(body);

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

    const { email } = validationResult.data;

    // Mock password reset logic
    // In production, generate reset token and send email
    // TODO: Implement email sending logic
    void email; // Acknowledge email is used in production

    return NextResponse.json({
      success: true,
      message: 'Password reset link sent to your email',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
