import { NextResponse } from 'next/server';
import * as fs from 'fs';
import * as path from 'path';

const ORDERS_FILE = path.join(process.cwd(), 'owner_orders.csv');

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, phone, address, paymentMode, cart, total } = data;

    // Combine cart items into one string for the CSV
    const itemsString = cart.map((c: any) => `${c.name} (x${c.quantity})`).join(' | ');

    const timestamp = new Date().toISOString();
    
    // We pass 1 for quantity column as it represents '1 Order Package' 
    // and itemsString contains the granular details
    const row = `"${timestamp}","${name} - ${phone} - ${address}","${itemsString}",1,"${paymentMode} - Total: ₹${total}"\n`;
    
    if (!fs.existsSync(ORDERS_FILE)) {
       fs.writeFileSync(ORDERS_FILE, `"Timestamp","Name","Item","Quantity","Payment Mode"\n`);
    }
    
    fs.appendFileSync(ORDERS_FILE, row);

    return NextResponse.json({ success: true, message: 'Order submitted successfully' });
  } catch (error: any) {
    console.error('Checkout Error:', error);
    return NextResponse.json({ error: 'Failed to process checkout' }, { status: 500 });
  }
}
