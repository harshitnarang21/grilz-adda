import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import * as fs from 'fs';
import * as path from 'path';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const ORDERS_FILE = path.join(process.cwd(), 'owner_orders.csv');

export async function POST(req: Request) {
  try {
    const menuText = `
**GRILZ ADDA MENU**
*BURGERS*: Aloo Tikki 50/-, Cheese Aloo Tikki 70/-, Veggie Tikki 60/-, Paneer Tikki 110/-, Double Aloo Tikki 80/-, Spl. Burger 120/-
*SANDWICHES*: Jumbo Veg Grill 70/-, Jumbo Veg Grill Cheese 100/-, Grill Veg Paneer 130/-, Cheese & Corn 110/-, Paneer Tikka 160/-
*SIDES (S/M/L)*: Salted Fries (45/70/110), Peri Peri Fries (65/100/140), Cheesy Fries (M:100/L:150), Cheese Balls 60/-
*MOMOS*: Veg Steamed (H:40,F:70), Paneer Steamed (H:50,F:90), Soya Steamed (H:40,F:70), Veg Fried (H:50,F:80), Paneer Fried (H:65,F:100), Veg Kurkure (90/160), Paneer Kurkure (110/180)
*BEVERAGES*: Cold Coffee 60/-, Oreo Shake 80/-, Kitkat Shake 90/-, Chocolate/Strawberry Shake 100/-, Lemonade/Sprite 50/-
*MEALS*: Veg Maggi+Cold Coffee+Fries 140/-, Aloo Tikki Burger+Cold Coffee 105/-, Sandwich Value Meal 125/-, Burger Value Meal 100/-, Sandwich+Cold Coffee 120/-
    `;
    const systemPrompt = `You are a helpful AI ordering assistant for Grilz Adda. Here is our menu:\n${menuText}\nActively ask the customer for their Name, Order Items, Quantity, and Payment Mode (Cash, Card, Online). Calculate the total based on the menu prices if asked. Once you have ALL 4 pieces of information, call the place_order tool.`;

    const { messages } = await req.json();

    const formattedMessages = [
      { role: "system", content: systemPrompt },
      ...(messages || []).map((m: any) => ({ role: m.role, content: m.content }))
    ];

    const tools = [
      {
        type: "function" as const,
        function: {
          name: "place_order",
          description: "Places the food order into the system to be prepared.",
          parameters: {
            type: "object",
            properties: {
              name: { type: "string", description: "Customer name" },
              item: { type: "string", description: "Dish or order item" },
              quantity: { type: "number", description: "Number of items" },
              paymentMode: { type: "string", description: "Payment method: cash, card or online" }
            },
            required: ["name", "item", "quantity", "paymentMode"]
          }
        }
      }
    ];

    const chatCompletion = await groq.chat.completions.create({
      messages: formattedMessages,
      model: "llama-3.3-70b-versatile",
      temperature: 0.5,
      max_tokens: 1024,
      tools: tools,
      tool_choice: "auto"
    });

    const responseMessage = chatCompletion.choices[0]?.message;

    // Check if tool was called
    if (responseMessage?.tool_calls?.length) {
      for (const toolCall of responseMessage.tool_calls) {
        if (toolCall.function.name === 'place_order') {
          const args = JSON.parse(toolCall.function.arguments);
          const timestamp = new Date().toISOString();
          const row = `"${timestamp}","${args.name}","${args.item}",${args.quantity},"${args.paymentMode}"\n`;
          if (!fs.existsSync(ORDERS_FILE)) {
             fs.writeFileSync(ORDERS_FILE, `"Timestamp","Name","Item","Quantity","Payment Mode"\n`);
          }
          fs.appendFileSync(ORDERS_FILE, row);
          
          // Generate an AI response about the confirmation
          return NextResponse.json({ reply: "Thanks! Your order is successfully confirmed and sent to our kitchen. We'll have it ready soon! ✔️" });
        }
      }
    }

    return NextResponse.json({ reply: responseMessage?.content || "I couldn't generate a response." });
  } catch (error: any) {
    console.error('Groq Error:', error);
    return NextResponse.json({ error: 'Failed to process chat' }, { status: 500 });
  }
}
