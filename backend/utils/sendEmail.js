// backend/utils/sendEmail.js
import nodemailer from "nodemailer";

export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // true for 465, false for 587
      auth: {
        user: process.env.EMAIL_USER, // Gmail App Password required
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Dineflow Admin" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      text,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Email sent successfully to:", to, "Response:", info.response);
    return info;
  } catch (err) {
    console.error("Email sending failed:", err.message);
    throw new Error("Email sending failed: " + err.message);
  }
};
