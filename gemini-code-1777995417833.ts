import Anthropic from '@anthropic-ai/sdk';
import { NextResponse } from 'next/server';

// إعداد مكتبة Anthropic بمفتاحك السري
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY, 
});

export async function POST(req: Request) {
  try {
    const { content } = await req.json();

    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 1024,
      system: "You are an expert Godot 4 game developer. Help the user with GDScript and engine questions.",
      messages: [{ role: "user", content: content }],
    });

    // إرسال الرد للواجهة الأمامية
    return NextResponse.json({ reply: response.content[0].text });
  } catch (error: any) {
    console.error("Error:", error);
    return NextResponse.json({ error: "حدث خطأ في الاتصال بالسيرفر" }, { status: 500 });
  }
}