import nodemailer from 'nodemailer';

export const sendEmail = async (to, subject, message) => {
    const transporter = nodemailer.createTransport({
        host: 'smtp.office365.com',  // Office 365 SMTP server
        port: 587,  // SMTP port for STARTTLS
        secure: false, // Use TLS
        auth: {
          user: process.env.EMAIL_USER, 
          pass: process.env.EMAIL_PASS, 
        },
      });
    

  const mailOptions = {
    from: 'contact@mtcisims.tn', 
    to,
    subject,
    text: message,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Email sent: ' + info.response);
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
};
