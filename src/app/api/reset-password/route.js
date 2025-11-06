import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req) {
  const { token, id, newPassword } = await req.json();

  if (!token || !id || !newPassword) {
    return NextResponse.json(
      { error: "Token, user ID, and new password are required" },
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

    console.log('User found:', user);

    // Debugging: Check if token and expiration date match correctly
    console.log('Reset token from user:', user.resetToken);
    console.log('Token from request:', token);
    console.log('Reset token expiration:', user.resetTokenExpiration);
    console.log('Current time:', new Date());

    if (user.resetToken !== token || user.resetTokenExpiration < new Date()) {
      return NextResponse.json(
        { error: "Invalid or expired reset token" },
        { status: 400 }
      );
    }

    // Ensure the new password is strong (you can customize this regex as needed)
    const passwordStrengthRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordStrengthRegex.test(newPassword)) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters long and contain both letters and numbers" },
        { status: 400 }
      );
    }

    // Hash the new password using bcrypt
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // Update the password and clear the reset token and expiration date
    await prisma.user.update({
      where: { id: user.id },
      data: {
        password: hashedPassword,
        resetToken: null,
        resetTokenExpiration: null,
      },
    });

    return NextResponse.json({ message: "Password reset successful" }, { status: 200 });
  } catch (error) {
    console.error("Error resetting password:", error);
    return NextResponse.json({ error: "An error occurred while resetting the password" }, { status: 500 });
  }
}
