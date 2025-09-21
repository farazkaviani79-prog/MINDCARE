import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero(){
  return (
    <section className="mt-8 text-center">
      <motion.h1 initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:0.8}} className="text-5xl font-extrabold text-gray-800">
        روانشناس شخصیِ شما — همیشه کنارِ شما
      </motion.h1>
      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        با دکتر آریا صحبت کن، شرح‌حال ساختاریافته بگیر و در صورت نیاز به روانشناس واقعی ارجاع بگیر.
      </p>
      <div className="mt-8">
        <Link href="/chat" className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl shadow hover:bg-indigo-700">شروع رایگان</Link>
      </div>
    </section>
  );
}
