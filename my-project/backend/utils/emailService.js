const nodemailer = require('nodemailer');

// Configure email transporter using Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'v.sejal6219@gmail.com',
    pass: process.env.EMAIL_PASSWORD || 'xppa lmpt rhhm efzg', // App password for Gmail
  },
});

// Function to send login notification email
const sendLoginNotification = async (userName, userEmail, userId) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'v.sejal6219@gmail.com',
      to: 'v.sejal6219@gmail.com', // Your email to receive notifications
      subject: `New Login Alert - ${userName}`,
      html: `
        <h2>New User Login</h2>
        <p><strong>User Details:</strong></p>
        <ul>
          <li><strong>Name:</strong> ${userName}</li>
          <li><strong>Email:</strong> ${userEmail}</li>
          <li><strong>User ID:</strong> ${userId}</li>
          <li><strong>Login Time:</strong> ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</li>
        </ul>
        <p><em>This is an automated notification from your e-commerce platform.</em></p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Login notification sent for user: ${userName} (${userEmail})`);
    return true;
  } catch (error) {
    console.error('Error sending login notification email:', error);
    return false;
  }
};

// Function to send registration confirmation email to customer
const sendRegistrationEmail = async (userName, userEmail) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER || 'v.sejal6219@gmail.com',
      to: userEmail,
      subject: 'Welcome to Our E-commerce Store!',
      html: `
        <h2>Welcome, ${userName}!</h2>
        <p>Thank you for registering with us. We're excited to have you as part of our community.</p>
        <p>You can now:</p>
        <ul>
          <li>Browse our products</li>
          <li>Add items to your cart</li>
          <li>Place orders</li>
          <li>Track your deliveries</li>
        </ul>
        <p>If you have any questions, feel free to contact us.</p>
        <p>Happy shopping!</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Registration confirmation email sent to: ${userEmail}`);
    return true;
  } catch (error) {
    console.error('Error sending registration email:', error);
    return false;
  }
};

module.exports = {
  sendLoginNotification,
  sendRegistrationEmail,
};
