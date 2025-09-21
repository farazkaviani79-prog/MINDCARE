"use client";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export default function ChatUI(){
  const [messages, setMessages] = useState(() => JSON.parse(localStorage.getItem("mc_messages")||"[]"));
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef();

  useEffect(()=> {
    localStorage.setItem("mc_messages", JSON.stringify(messages));
    if(scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages]);

  async function send(){
    if(!text.trim()) return;
    const user = { role: "user", content: text, ts: Date.now() };
    setMessages(prev => [...prev, user]);
    setText("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({ message: user.content, history: messages })
      });
      const data = await res.json();
      if(data.error) throw new Error(data.error);
      const aiMsg = { role: "assistant", content: data.reply, ts: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
      if(data.emergency){
        // optional: show alert or prominent banner
        alert("سامانه علائم اضطراری را تشخیص داد. در صورت خطر فوری، با اورژانس تماس بگیرید.");
      }
    } catch(err) {
      console.error(err);
      const errMsg = { role: "assistant", content: "خطا در ارتباط با سرور. دوباره تلاش کنید.", ts: Date.now() };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <div ref={scrollRef} className="h-[60vh] overflow-y-auto p-3 flex flex-col gap-3">
        {messages.map((m,i)=>(
          <div key={i} className={clsx("max-w-[78%] px-4 py-2 rounded-xl", m.role === "user" ? "self-end bg-indigo-600 text-white" : "self-start bg-gray-100 text-black")}>
            {m.content}
          </div>
        ))}
        {loading && <div className="self-start text-sm text-gray-500">دکتر آریا در حال تایپ کردن…</div>}
      </div>

      <div className="mt-3 flex gap-3">
        <input value={text} onChange={(e)=>setText(e.target.value)} onKeyDown={(e)=> e.key==='Enter' && send()} className="flex-1 border rounded-full px-4 py-2 focus:outline-none" placeholder="پیام خود را بنویسید..." />
        <button disabled={loading} onClick={send} className="bg-indigo-600 text-white px-5 py-2 rounded-full disabled:opacity-60">ارسال</button>
      </div>
    </div>
  );
}
