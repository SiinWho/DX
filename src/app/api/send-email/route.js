import nodemailer from 'nodemailer';

export async function POST(req) {
  const { to, subject, message } = await req.json();

  if (!to || !subject || !message) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
  }

  // Configure the Nodemailer transporter
  const transporter = nodemailer.createTransport({
    host: 'smtp.office365.com',  // Office 365 SMTP server
    port: 587,  // SMTP port for STARTTLS
    secure: false, // Use TLS
    auth: {
      user: process.env.EMAIL_USER, // Your Brevo email address (SMTP username)
      pass: process.env.EMAIL_PASS, // Your Brevo API key (SMTP password)
    },
  });

  // Create the email content
  const mailOptions = {
    from: 'contact@mtcisims.tn', // Your Brevo email address
    to: to,
    subject: subject,
    text: message,
  };

  try {
    // Send the email
    const info = await transporter.sendMail(mailOptions);
    return new Response(JSON.stringify({ message: 'Email sent successfully', response: info }), {
      status: 200,
    });
  } catch (error) {
    console.error('Error sending email:', error);
    return new Response(JSON.stringify({ error: 'Failed to send email' }), { status: 500 });
  }
}
