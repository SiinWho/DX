import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import nodemailer from "nodemailer";

const prisma = new PrismaClient();

export async function POST(req) {
  let email;

  // Catch JSON parsing errors
  try {
    const { email: requestEmail } = await req.json();
    email = requestEmail;
  } catch (error) {
    return NextResponse.json({ error: "Invalid request format" }, { status: 400 });
  }

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  try {
    const user = await prisma.user.findUnique({
      where: { email },
      select: { id: true, fullName: true }, // Fetch fullName along with id
    });

    if (!user) {
      // If the email doesn't exist, inform the user (this is a security measure)
      return NextResponse.json(
        { message: "If that email exists, a reset link has been sent." },
        { status: 200 }
      );
    }

    // Generate a reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // Store token with expiration (1 hour)
    await prisma.user.update({
      where: { email },
      data: {
        resetToken,
        resetTokenExpiration: new Date(Date.now() + 3600000), // 1 hour from now
      },
    });

    // Send email with reset link
    const transporter = nodemailer.createTransport({
      host: "smtp.office365.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const resetLink = `${process.env.NEXT_PUBLIC_BASE_URL}/pwdreset?token=${resetToken}&id=${user.id}`;
    const fullName = user.fullName || "User";

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h1 style="color: #0056b3;">Password Reset Request</h1>
        <p>Hello <strong>${fullName}</strong>,</p>
        <p>You requested a password reset for your account. Please click the button below to reset your password:</p>
        <p style="text-align: center;">
          <a href="${resetLink}" 
            style="display: inline-block; padding: 10px 20px; font-size: 16px; color: #fff; background-color: #0056b3; text-decoration: none; border-radius: 5px;">
            Reset Password
          </a>
        </p>
        <p>If you didn’t request this, please ignore this email.</p>
        <hr>
        <p style="font-size: 12px; color: #888;">
          This link is valid for 1 hour. If you encounter any issues, please contact our support team.
        </p>
      </div>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Password Reset",
      html: htmlContent,
    });

    return NextResponse.json(
      { message: "If that email exists, a reset link has been sent." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error during password reset:", error);
    return NextResponse.json(
      { error: `Error: ${error.message}` },
      { status: 500 }
    );
  }
}
