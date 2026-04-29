import { Send } from 'lucide-react';

export default function Contact() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };
    console.log('Contact form submitted:', data);
    form.reset();
  };

  return (
    <section id="contact" className="bg-black py-32 px-6 text-center">
      <div className="max-w-2xl mx-auto">
        <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4">Inquire</p>
        <h2 className="font-serif-display text-5xl md:text-6xl text-white mb-6">
          Let's make something.
        </h2>
        <p className="text-white/60 text-base mb-10">
          Commercial inquiries, festival programming, press, or just to say hello.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            type="text"
            placeholder="Your name"
            className="liquid-glass rounded-full px-6 py-4 w-full bg-transparent text-white placeholder:text-white/40 outline-none"
          />
          <input
            name="email"
            type="email"
            placeholder="your@email.com"
            className="liquid-glass rounded-full px-6 py-4 w-full bg-transparent text-white placeholder:text-white/40 outline-none"
          />
          <textarea
            name="message"
            placeholder="Tell me about the project"
            className="liquid-glass rounded-3xl px-6 py-4 w-full bg-transparent text-white placeholder:text-white/40 outline-none min-h-[140px] resize-none"
          />
          <button
            type="submit"
            className="liquid-glass rounded-full px-8 py-4 text-white font-medium hover:bg-white/5 transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            <Send size={18} />
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
