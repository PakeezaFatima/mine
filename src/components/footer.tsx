export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 text-center mt-10">
      <p>© {new Date().getFullYear()} My Portfolio. All rights reserved.</p>

      {/* Social Icons */}
      <div className="flex justify-center gap-6 mt-4 text-xl">
        {/* Facebook */}
        <a href="https://facebook.com" target="_blank" className="hover:text-blue-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22 12a10 10 0 1 0-11.5 9.9v-7h-2v-3h2v-2.3c0-2 1.2-3.1 3-3.1.9 0 1.8.2 1.8.2v2h-1c-1 0-1.3.6-1.3 1.2V12h2.3l-.4 3h-1.9v7A10 10 0 0 0 22 12"/>
          </svg>
        </a>

        {/* Instagram */}
        <a href="https://instagram.com" target="_blank" className="hover:text-pink-500">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm10 2c1.7 0 3 1.3 3 3v10c0 1.7-1.3 3-3 3H7c-1.7 0-3-1.3-3-3V7c0-1.7 1.3-3 3-3h10zm-5 3a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6zm4.8-2.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z"/>
          </svg>
        </a>

        {/* WhatsApp */}
        <a href="https://wa.me/923001234567" target="_blank" className="hover:text-green-400">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 4a10 10 0 0 0-16.5 11.4L2 22l6.7-1.8A10 10 0 1 0 20 4zm-8 15a8 8 0 0 1-4.1-1.1l-.3-.2-4.1 1.1 1.1-4-.2-.3A8 8 0 1 1 12 19zm4.3-5.3c-.2-.1-1.2-.6-1.4-.7s-.3-.1-.5.1-.6.7-.7.8-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4 0-.4.2-.6l.3-.4c.2-.2.2-.3.3-.5s0-.4 0-.5c0-.1-.5-1.2-.7-1.6s-.4-.4-.5-.4h-.4c-.2 0-.5 0-.7.3s-.9.8-.9 2 1 2.3 1.2 2.5c.2.3 2 3.1 5 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.2-.5 1.3-1s.2-.9.2-1-.1-.2-.3-.3z"/>
          </svg>
        </a>
      </div>
    </footer>
  );
}
