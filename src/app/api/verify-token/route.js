import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req) {
  const url = new URL(req.url);
  const token = url.searchParams.get('token');
  const id = url.searchParams.get('id');

  console.log('Received token:', token); // Log token
  console.log('Received user ID:', id);  // Log user ID

  if (!token || !id) {
    return NextResponse.json(
      { error: "Token and user ID are required" },
      { status: 400 }
    );
  }

  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    console.log('Reset token from user:', user.resetToken);
    console.log('Token from request:', token);
    console.log('Reset token expiration:', user.resetTokenExpiration);
    console.log('Current time:', new Date());

    // Check if the reset token and expiration are valid
    if (user.resetToken !== token || user.resetTokenExpiration < new Date()) {
      return NextResponse.json(
        { error: "Invalid or expired reset token" },
        { status: 400 }
      );
    }

    // If valid, return success
    return NextResponse.json(
      { message: "Token is valid" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error verifying token:", error);
    return NextResponse.json(
      { error: "An error occurred while verifying the token" },
      { status: 500 }
    );
  }
}
