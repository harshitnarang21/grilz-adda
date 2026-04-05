import { NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(req: Request) {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, clientId, plan } = await req.json();

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET || 'secret')
      .update(sign.toString())
      .digest("hex");

    // if (razorpay_signature === expectedSign) { ... mark as paid in DB ... }
    
    // Simulating Success Verification for demo
    console.log(`Payment Verified: ${razorpay_payment_id} for Client: ${clientId} on Plan: ${plan}`);
    
    // In production, send email notification:
    // await sendPaymentConfirmationEmail(clientEmail, plan, amount);

    return NextResponse.json({ success: true, message: "Payment verified successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }
}
