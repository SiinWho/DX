import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { sendConfirmationEmail } from '@/lib/sendconfirm';

const prisma = new PrismaClient();

export async function POST(request) {
  try {
    const { fullName, email, password, phoneNumber, university } = await request.json();
    console.log('Received data:', { fullName, email, phoneNumber, university });

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      console.warn('User already exists:', email);
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log('Hashed password:', hashedPassword);

    // Generate confirmation token
    const confirmationToken = crypto.randomBytes(32).toString('hex');
    console.log('Confirmation token:', confirmationToken);

    // Create new user
    const newUser = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        phoneNumber,
        university,
        emailConfirmed: false,
        confirmationToken, // Save the token
        paymentStatus: 'not_paid',
      },
    });
    console.log('New user created:', newUser);

    // Send confirmation email with the user's name
    try {
      await sendConfirmationEmail(newUser.email, confirmationToken, newUser.id, newUser.fullName);
      console.log('Confirmation email sent to:', newUser.email);
    } catch (emailError) {
      console.error('Email sending failed:', emailError.message || emailError);
      return NextResponse.json({ error: 'Email sending failed' }, { status: 500 });
    }

    // Return success response
    return NextResponse.json(
      {
        message: 'User created. Please check your email to confirm.',
        user: {
          id: newUser.id,
          email: newUser.email,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: 'Signup failed' }, { status: 500 });
  }
}
