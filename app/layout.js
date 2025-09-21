import "../styles/globals.css";

export const metadata = {
  title: "MindCare AI — روانشناس شخصی",
  description: "مشاوره روانشناسی هوش مصنوعی — دکتر آریا"
};

export default function RootLayout({ children }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="antialiased bg-gradient-to-b from-indigo-50 to-white min-h-screen">
        {children}
      </body>
    </html>
  );
}
