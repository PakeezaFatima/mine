import React from "react";
import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-16">
      <div className="container mx-auto flex flex-col md:flex-row items-center px-6">
        
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, I'm <span className="text-yellow-300">Your Name</span>
          </h1>
          <p className="text-lg mb-6">
            A passionate web developer crafting modern and responsive websites
            with <span className="font-semibold">Next.js</span> and{" "}
            <span className="font-semibold">Tailwind CSS</span>.
          </p>
          <a
            href="/contact"
            className="bg-yellow-400 text-black px-6 py-3 rounded-full font-medium shadow-md hover:bg-yellow-300 transition"
          >
            Hire Me
          </a>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/profile.png" // apni pic public folder me daal den (public/profile.png)
            alt="Profile Picture"
            width={300}
            height={300}
            className="rounded-full border-4 border-white shadow-lg"
          />
        </div>
      </div>
    </header>
  );
}
