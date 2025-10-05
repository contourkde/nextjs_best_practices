import { NextResponse } from 'next/server';
import { resetPasswordSchema } from '@/features/auth/types/auth.types';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate request body
    const validationResult = resetPasswordSchema.safeParse(body);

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

    const { password } = validationResult.data;

    // Mock password reset logic
    // In production, verify reset token and update password in database
    // TODO: Implement password hashing and database update
    void password; // Acknowledge password is used in production

    return NextResponse.json({
      success: true,
      message: 'Password reset successfully',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
