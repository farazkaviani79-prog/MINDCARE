'use client';
import { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMsg = { role: "user", content: input };
    setMessages([...messages, newMsg]);

    const fakeAI = {
      role: "assistant",
      content: "ممنون از اینکه با من صحبت کردی. میشه بیشتر درباره احساست توضیح بدی؟",
    };

    setTimeout(() => {
      setMessages((prev) => [...prev, fakeAI]);
    }, 1000);

    setInput("");
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      <header className="p-4 bg-white shadow text-indigo-700 font-bold text-xl text-center">
        روانشناس AI
      </header>
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`p-3 rounded-xl max-w-xs ${msg.role === "user" ? "bg-indigo-600 text-white ml-auto" : "bg-gray-200 text-black mr-auto"}`}>
            {msg.content}
          </div>
        ))}
      </div>
      <div className="p-4 bg-white flex space-x-2 border-t">
        <input
          className="flex-1 border rounded-xl px-4 py-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="پیام خود را بنویسید..."
        />
        <button onClick={sendMessage} className="bg-indigo-600 text-white px-4 py-2 rounded-xl">
          ارسال
        </button>
      </div>
    </div>
  );
}