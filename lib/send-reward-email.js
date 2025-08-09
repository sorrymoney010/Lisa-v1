// lib/send-reward-email.js
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

export async function sendRewardEmail(to, points) {
  const templates = {
    25: {
      subject: "🔥 Your First Key to My Vault",
      content: "Here’s your private photo pack: [LINK]",
    },
    50: {
      subject: "💋 You’ve Unlocked Me Completely",
      content: "Your exclusive video & voice message: [LINK]",
    },
  };

  const { subject, content } = templates[points] || {
    subject: "Thank you!",
    content: "Enjoy your experience.",
  };

  const msg = {
    to,
    from: process.env.FROM_EMAIL,
    subject,
    html: `<div style="font-family:monospace;color:#0f0;background:#111;padding:20px;">
      <h2>${subject}</h2>
      <p>${content}</p>
      <br>
      <em>-- Lisa, your AI lover</em>
    </div>`,
  };

  await sgMail.send(msg);
}