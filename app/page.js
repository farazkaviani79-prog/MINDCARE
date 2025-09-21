import Link from "next/link";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-pink-100">
      <header className="flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold text-indigo-700">MindCare AI</h1>
        <nav className="space-x-6">
          <Link href="/chat" className="text-gray-700 hover:text-indigo-600">شروع گفتگو</Link>
          <Link href="#" className="text-gray-700 hover:text-indigo-600">درباره ما</Link>
        </nav>
      </header>

      <main className="flex flex-col items-center justify-center text-center mt-20 px-6">
        <motion.h2 
          className="text-5xl font-extrabold text-gray-800 leading-tight"
          initial={{ opacity: 0, y: 40 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
          روانشناس شخصی شما<br/>در هر لحظه و هر مکان
        </motion.h2>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl">
          MindCare AI یک هوش مصنوعی روانشناس حرفه‌ای است که به شما گوش می‌دهد، 
          وضعیت روحی‌تان را تحلیل می‌کند و راهنمایی‌های علمی ارائه می‌دهد.
        </p>
        <Link href="/chat">
          <motion.button 
            className="mt-8 bg-indigo-600 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-indigo-700"
            whileHover={{ scale: 1.05 }}
          >
            شروع مشاوره رایگان
          </motion.button>
        </Link>
      </main>
    </div>
  );
}