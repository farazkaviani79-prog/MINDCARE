import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const SYSTEM_PROMPT = `تو "دکتر آریا" هستی — یک روانشناس حرفه‌ای، همدل و دقیق.
قواعد: با لحنی همدلانه خوش‌آمد بگو، سپس سؤالات باز و ساختاری بپرس تا شرح‌حال کامل شود.
در هر پاسخ: خلاصه‌ای کوتاه (2-4 خط) و یک یا دو راهکار عملی بده.
اگر هر علامتی از خودآسیبی یا خطر فوری مشاهده شد، به‌صورت قاطع به کاربر بگو که در خطر فوری است و او را به تماس با اورژانس یا فرد مورد اعتماد ارجاع بده.`;

function detectEmergency(text){
  if(!text) return {level:'low'};
  const t = text.toLowerCase();
  const high = ['میخوام بمیرم','خودکشی','نمیخوام زنده بمونم','می‌خواهم خودکشی','برنامه برای خودکشی'];
  const med = ['فکر خودکشی','افکار خودآسیبی','خیلی ناامید','نمی‌تونم ادامه بدم'];
  for(const k of high) if(t.includes(k)) return {level:'high', reason:k};
  for(const k of med) if(t.includes(k)) return {level:'medium', reason:k};
  return {level:'low'};
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { message, history } = body;
    if(!message) return NextResponse.json({ error: 'message required' }, { status: 400 });

    const emergency = detectEmergency(message);
    if(emergency.level === 'high') {
      return NextResponse.json({
        reply: "متاسفم که اینطور احساس می‌کنید. اگر در خطر فوری هستید فوراً با شمارهٔ اورژانس محل خود تماس بگیرید یا به نزدیک‌ترین مرکز درمانی مراجعه کنید. آیا می‌خواهید من شماره‌ها و منابع محلی را نشان دهم؟",
        emergency: true
      });
    }

    // ساخت آرایهٔ ورودی برای مدل (از تاریخچهٔ ساده استفاده می‌کنیم)
    const input = [
      { role: "system", content: SYSTEM_PROMPT },
      ...(Array.isArray(history) ? history.slice(-10).map(h => ({ role: h.role === 'user' ? 'user' : 'assistant', content: h.content })) : []),
      { role: "user", content: message }
    ];

    const resp = await client.responses.create({
      model: "gpt-4o-mini",
      input,
      max_tokens: 700,
      temperature: 0.7
    });

    const answer = resp.output_text ?? (resp.output && resp.output[0] && resp.output[0].content && resp.output[0].content[0] && resp.output[0].content[0].text) ?? "متأسفانه پاسخی دریافت نشد.";
    return NextResponse.json({ reply: answer, emergency: false });

  } catch (err) {
    console.error("chat error:", err);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
