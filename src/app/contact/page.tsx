export default function Contact() {
  return (
    <section className="max-w-3xl mx-auto py-20 px-6 text-center">
      <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
      <p className="text-gray-600 mb-6">Feel free to reach out via email or WhatsApp.</p>
      <form className="flex flex-col gap-4">
        <input type="text" placeholder="Your Name" className="p-3 border rounded-lg" required />
        <input type="email" placeholder="Your Email" className="p-3 border rounded-lg" required />
        <textarea placeholder="Your Message" rows={5} className="p-3 border rounded-lg" required />
        <button className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
