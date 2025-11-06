import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req) {
  // Use req.nextUrl for Next.js 13+
  const url = req.nextUrl;
  const id = url.searchParams.get('id');  // Get the id from the URL
  const token = url.searchParams.get('token');

  // Check if token or id is not provided
  if (!token || !id) {
    console.log('No token or id provided');
    return NextResponse.json({ error: 'Token or id not provided.' }, { status: 400 });
  }

  try {
    console.log(`Looking for user with id: ${id} and token: ${token}`);

    // Use findUnique() to search by id
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },  // Ensure the ID is treated as a number
    });

    if (!user) {
      console.log(`No user found for id: ${id}`);
      return NextResponse.json({ error: 'Invalid user.' }, { status: 400 });
    }

    // Check if the email is already confirmed
    if (user.emailConfirmed) {
      console.log(`Email already confirmed for user: ${user.id}`);
      return NextResponse.json(
        { message: 'Your email has already been confirmed.' },
        { status: 200 }
      );
    }

    // If token is provided, verify the token
    if (user.confirmationToken !== token) {
      console.log(`Token does not match for user: ${user.id}`);
      return NextResponse.json({ error: 'Invalid or expired token.' }, { status: 400 });
    }

    console.log(`User found: ${user.id}, confirming email`);

    // Update user to confirm email and clear token
    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailConfirmed: true,
        confirmationToken: null,  // Clear the token after confirmation
      },
    });

    console.log('Email confirmed successfully');
    return NextResponse.json({ message: 'Email successfully confirmed!' }, { status: 200 });
  } catch (error) {
    // Handle errors
    if (error instanceof Error) {
      console.error('Error confirming email:', error.message);  // Log just the error message
    } else {
      console.error('Unknown error confirming email:', error);
    }

    return NextResponse.json(
      { error: `An error occurred while confirming your email: ${error.message || error}` },
      { status: 500 }
    );
  }
}
