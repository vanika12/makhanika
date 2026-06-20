const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const sendEmail = async ({ to, subject, html }) => {
  const transporter = createTransporter();
  const mailOptions = {
    from: `"MakhanaVerse" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  };
  return await transporter.sendMail(mailOptions);
};

const emailTemplates = {
  welcome: (name) => `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#FDFAF5;padding:40px;border-radius:12px;">
      <div style="text-align:center;margin-bottom:30px;">
        <h1 style="color:#3D2B1F;font-size:32px;margin:0;">MakhanaVerse</h1>
        <p style="color:#D4A843;font-size:14px;letter-spacing:3px;text-transform:uppercase;">Premium Makhana</p>
      </div>
      <h2 style="color:#3D2B1F;">Welcome, ${name}! 🎉</h2>
      <p style="color:#666;line-height:1.6;">Thank you for joining MakhanaVerse — India's premium makhana destination. Explore our handcrafted flavors and experience the luxury of healthy snacking.</p>
      <a href="${process.env.FRONTEND_URL}" style="display:inline-block;background:#D4A843;color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;margin-top:20px;">Shop Now</a>
    </div>
  `,
  verifyEmail: (name, url) => `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#FDFAF5;padding:40px;border-radius:12px;">
      <h1 style="color:#3D2B1F;text-align:center;">MakhanaVerse</h1>
      <h2 style="color:#3D2B1F;">Verify Your Email</h2>
      <p style="color:#666;line-height:1.6;">Hi ${name}, please click below to verify your email address. This link expires in 24 hours.</p>
      <a href="${url}" style="display:inline-block;background:#D4A843;color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;">Verify Email</a>
    </div>
  `,
  resetPassword: (name, url) => `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#FDFAF5;padding:40px;border-radius:12px;">
      <h1 style="color:#3D2B1F;text-align:center;">MakhanaVerse</h1>
      <h2 style="color:#3D2B1F;">Reset Your Password</h2>
      <p style="color:#666;line-height:1.6;">Hi ${name}, click below to reset your password. This link expires in 10 minutes.</p>
      <a href="${url}" style="display:inline-block;background:#D4A843;color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;">Reset Password</a>
      <p style="color:#999;font-size:12px;margin-top:20px;">If you didn't request this, ignore this email.</p>
    </div>
  `,
  orderConfirmation: (order) => `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;background:#FDFAF5;padding:40px;border-radius:12px;">
      <h1 style="color:#3D2B1F;text-align:center;">MakhanaVerse</h1>
      <h2 style="color:#3D2B1F;">Order Confirmed! 🛍️</h2>
      <p style="color:#666;">Your order <strong>#${order._id}</strong> has been confirmed.</p>
      <p style="color:#666;">Total: <strong>₹${order.totalAmount}</strong></p>
      <p style="color:#666;">Payment: ${order.paymentMethod.toUpperCase()}</p>
      <a href="${process.env.FRONTEND_URL}/orders/${order._id}" style="display:inline-block;background:#D4A843;color:#fff;padding:14px 28px;border-radius:8px;text-decoration:none;font-weight:bold;">Track Order</a>
    </div>
  `,
};

module.exports = { sendEmail, emailTemplates };
