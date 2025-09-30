export default function Projects() {
  const projects = [
    { id: 1, title: "E-commerce Website", desc: "Modern shop built with Next.js" },
    { id: 2, title: "Portfolio", desc: "Personal portfolio with Tailwind" },
    { id: 3, title: "Blog Platform", desc: "Full-stack blog with authentication" },
  ];

  return (
    <section className="max-w-5xl mx-auto py-20 px-6">
      <h2 className="text-4xl font-bold text-center mb-10">My Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((p) => (
          <div key={p.id} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-3 text-blue-600">{p.title}</h3>
            <p className="text-gray-600">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
