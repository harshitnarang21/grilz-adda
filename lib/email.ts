// lib/email.ts
import { Resend } from 'resend';

// Use a fallback to prevent runtime crashes if key is empty during local dev without an env file.
const resend = new Resend(process.env.RESEND_API_KEY || 're_mock'); 

export async function sendLeadAlertEmail(to: string, leadName: string, botName: string) {
  try {
    const data = await resend.emails.send({
      from: 'Narang Automated Agency Leads <leads@neuralserve.com>',
      to: [to],
      subject: 'New Lead Captured! 🚀',
      html: `
        <div>
          <h2>You have a new lead!</h2>
          <p><strong>Name:</strong> ${leadName}</p>
          <p><strong>Source:</strong> ${botName}</p>
          <br/>
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">View in Dashboard</a>
        </div>
      `,
    });
    return data;
  } catch (error) {
    console.error('Resend Error:', error);
    throw error;
  }
}

export async function sendPaymentConfirmationEmail(to: string, plan: string, amount: number) {
  try {
    const data = await resend.emails.send({
      from: 'Narang Automated Agency Billing <billing@neuralserve.com>',
      to: [to],
      subject: 'Payment Confirmation - Welcome aboard! 🎉',
      html: `
        <div>
          <h2>Thank you for subscribing to the ${plan} Plan</h2>
          <p>We have successfully received your payment of ₹${amount}.</p>
          <p>We'll be in touch shortly to set up your AI Bots!</p>
        </div>
      `,
    });
    return data;
  } catch (error) {
    console.error('Resend Error:', error);
    throw error;
  }
}
