import Link from "next/link";

export default function NavBar(){
  return (
    <header className="py-4 px-6 flex items-center justify-between max-w-6xl mx-auto">
      <div className="flex items-center gap-3">
        <img src="/logo.svg" alt="logo" className="w-10 h-10"/>
        <div>
          <div className="text-lg font-bold text-indigo-700">MindCare</div>
          <div className="text-xs text-gray-500">روانشناس هوش مصنوعی</div>
        </div>
      </div>
      <nav className="space-x-4">
        <Link href="/" className="text-gray-600 hover:text-indigo-600">خانه</Link>
        <Link href="/chat" className="text-indigo-600 font-medium">شروع گفتگو</Link>
      </nav>
    </header>
  );
}
