import { Film } from 'lucide-react';

export default function Nav() {
  return (
    <nav className="relative z-20 pl-6 pr-6 py-6">
      <div className="liquid-glass rounded-full px-6 py-3 flex items-center justify-between max-w-5xl mx-auto">
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2 text-white font-semibold text-lg"
        >
          <Film size={24} />
          Parth
        </a>

        <div className="hidden md:flex gap-8">
          {(['Work', 'About', 'Contact'] as const).map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="text-white/80 hover:text-white transition-colors text-sm font-medium"
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href="#featured"
            className="text-white/80 hover:text-white transition-colors text-sm font-medium"
          >
            Reel
          </a>
          <a
            href="#contact"
            className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/5 transition-colors"
          >
            Inquire
          </a>
        </div>
      </div>
    </nav>
  );
}
