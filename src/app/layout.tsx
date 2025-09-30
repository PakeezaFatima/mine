import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "My Portfolio",
  description: "A modern personal portfolio",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Navbar */}
        <nav className="flex justify-between items-center px-6 py-4 shadow-md bg-white sticky top-0 z-50">
          <h1 className="text-2xl font-bold text-blue-600">MyPortfolio</h1>
          <ul className="flex gap-6">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-6 text-center mt-10">
          <p>© {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="https://facebook.com" target="_blank" className="hover:text-blue-500">Facebook</a>
            <a href="https://instagram.com" target="_blank" className="hover:text-pink-500">Instagram</a>
            <a href="https://wa.me/923001234567" target="_blank" className="hover:text-green-400">WhatsApp</a>
          </div>
        </footer>
      </body>
    </html>
  );
}
