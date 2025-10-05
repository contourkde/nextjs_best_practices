import { NextResponse } from 'next/server';
import { signupSchema } from '@/features/auth/types/auth.types';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate request body
    const validationResult = signupSchema.safeParse(body);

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

    const { email, password } = validationResult.data;

    // Mock user creation logic
    // In production, hash password and store in database
    // TODO: Implement password hashing and user creation
    void password; // Acknowledge password is used in production

    return NextResponse.json({
      success: true,
      message: 'Account created successfully',
      data: {
        user: {
          id: '1',
          email: email,
        },
      },
    });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
