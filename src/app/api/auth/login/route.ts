import { NextResponse } from 'next/server';
import { loginSchema } from '@/features/auth/types/auth.types';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate request body
    const validationResult = loginSchema.safeParse(body);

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

    // Mock authentication logic
    // In production, verify credentials against database
    if (email === 'demo@example.com' && password === 'password123') {
      return NextResponse.json({
        success: true,
        message: 'Login successful',
        data: {
          user: {
            id: '1',
            email: email,
          },
          token: 'mock-jwt-token',
        },
      });
    }

    return NextResponse.json(
      {
        success: false,
        message: 'Invalid credentials',
      },
      { status: 401 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

