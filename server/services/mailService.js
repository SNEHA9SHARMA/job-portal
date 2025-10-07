const nodemailer = require("nodemailer");

// Step 1: Create a transporter Promise (async initialization)
let transporterPromise = (async () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    // ✅ Gmail setup with App Password
    console.log("📧 Mailer configured for Gmail");
    return nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  } else {
    // ✅ Ethereal setup for local dev
    const testAccount = await nodemailer.createTestAccount();
    console.log("📧 Mailer configured for Ethereal");
    console.log(`🔗 Login at: https://ethereal.email and use: ${testAccount.user} / ${testAccount.pass}`);

    return nodemailer.createTransport({
      host: "smtp.ethereal.email",
      port: 587,
      secure: false,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });
  }
})();

// Step 2: sendMail function that waits for transporterPromise
async function sendMail(to, subject, text) {
  const transporter = await transporterPromise; // ✅ ensures initialization is done

  const info = await transporter.sendMail({
    from: process.env.EMAIL_USER || "no-reply@example.com",
    to,
    subject,
    text,
  });

  if (nodemailer.getTestMessageUrl(info)) {
    console.log("📨 Preview email at:", nodemailer.getTestMessageUrl(info));
  }

  return info;
}

module.exports = { sendMail };

