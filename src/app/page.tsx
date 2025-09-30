import Image from "next/image";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
      {/* Profile Image */}
      <div className="w-40 h-40 relative mb-6">
        <Image
          src="/profile.jpg" // 👉 apni image ko public/profile.jpg me daal dena
          alt="Profile"
          fill
          className="rounded-full object-cover shadow-lg"
        />
      </div>

      {/* Intro */}
      <h1 className="text-5xl font-extrabold text-blue-600 mb-4">
        Hi, I’m Your Name 👋
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mb-6">
        I’m a passionate Web Developer skilled in Next.js, TypeScript, and Tailwind CSS.  
        I love building modern, responsive, and beautiful web applications.
      </p>

      {/* Button */}
      <a
        href="/projects"
        className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        View My Projects
      </a>
    </section>
  );
}
