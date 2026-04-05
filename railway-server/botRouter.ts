import Groq from 'groq-sdk';
import twilio from 'twilio';
import { getConversation, saveConversation } from './conversationStore';
import * as fs from 'fs';
import * as path from 'path';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
// Fallback if env not set for compilation sake
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID || 'AC_dummy', process.env.TWILIO_AUTH_TOKEN || 'dummy');
const ORDERS_FILE = path.join(process.cwd(), '../owner_orders.csv');

export async function handleWhatsAppMessage(body: any) {
  const from = body.From; // "whatsapp:+1234567890"
  const to = body.To;     // The Twilio number receiving it
  const incomingMsg = body.Body;

  // 1. Check for human takeover
  if (incomingMsg.trim().toUpperCase() === 'TAKE OVER') {
    await twilioClient.messages.create({
      body: "Bot paused. A human will assist you shortly.",
      from: to,
      to: from
    });
    return;
  }

  // 2. Load Conversation History
  const messages = await getConversation(from);
  messages.push({ role: 'user', content: incomingMsg });

  const menuText = `
**GRILZ ADDA MENU**
*BURGERS*: Aloo Tikki 50/-, Cheese Aloo Tikki 70/-, Veggie Tikki 60/-, Paneer Tikki 110/-, Double Aloo Tikki 80/-, Chees Corn 90/-, Spl. Burger 120/-
*SANDWICHES*: Jumbo Veg Grill 70/-, Jumbo Veg Grill Cheese 100/-, Grill Veg Paneer 130/-, Cheese & Corn 110/-, Paneer Tikka 160/-, Aloo S/W 50/-
*MOMOS*: Veg Steamed (H:40,F:70), Paneer Steamed (H:50,F:90), Veg Fried (H:50,F:80), Paneer Fried (H:65,F:100), Veg Kurkure (90/160), Paneer Kurkure (110/180)
*SIDES (S/M/L)*: Salted Fries (45/70/110), Peri Peri Fries (65/100/140), Cheesy Fries (M:100/L:150), Veg Pizza Pocket 50/-, Cheese Balls 60/-
*BEVERAGES*: Cold Coffee 60/-, Oreo 80/-, Kitkat 90/-, Chocolate/Strawberry 100/-, Banana Shake 70/-, Lemonade 50/-
*MEALS*: Maggi+ColdCoffee+Fries 140/-, AlooTikki+ColdCoffee 105/-, Sandwich Value Meal 125/-, Burger Value Meal 100/-
  `;
  const systemPrompt = `You are the official WhatsApp ordering bot for Grilz Adda. Keep responses formatted for WhatsApp (*bolding* items/prices). Use this menu:\n${menuText}\nActively ask the customer for their Name, Exact Items, Quantity, and Payment Mode (Cash, Card, Online). Provide them the total price. Once you have ALL 4 pieces of information, call the place_order tool immediately.`;
  const contextMessages = [{ role: 'system', content: systemPrompt }, ...messages];

  const tools = [
    {
      type: "function" as const,
      function: {
        name: "place_order",
        description: "Places the food order into the system to be prepared.",
        parameters: {
          type: "object",
          properties: {
            name: { type: "string" },
            item: { type: "string" },
            quantity: { type: "number" },
            paymentMode: { type: "string" }
          },
          required: ["name", "item", "quantity", "paymentMode"]
        }
      }
    }
  ];

  // 4. Generate Response using Groq
  const chatCompletion = await groq.chat.completions.create({
    messages: contextMessages as any,
    model: "llama-3.3-70b-versatile",
    temperature: 0.5,
    max_tokens: 512,
    tools: tools,
    tool_choice: "auto"
  });

  const responseMessage = chatCompletion.choices[0]?.message;
  let reply = responseMessage?.content || "I'm sorry, I cannot respond right now.";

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
        
        reply = "✅ Great! Your order is successfully recorded on the owner's sheet! Expect it soon!";
      }
    }
  }

  // 5. Save History
  messages.push({ role: 'assistant', content: reply });
  await saveConversation(from, messages);

  // 6. Send Reply via Twilio
  await twilioClient.messages.create({
    body: reply,
    from: to,
    to: from
  });
}
