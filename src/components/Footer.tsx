import { AtSign, Video, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6 text-center">
      <div className="space-y-4">
        <p className="font-serif-display text-2xl text-white">Parth</p>
        <div className="flex justify-center gap-4">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
            <AtSign size={20} />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
            <Video size={20} />
          </a>
          <a href="mailto:parth00184@gmail.com" aria-label="Email" className="liquid-glass rounded-full p-4 text-white/80 hover:text-white hover:bg-white/5 transition-all">
            <Mail size={20} />
          </a>
        </div>
        <p className="text-white/40 text-xs">© 2026 Parth Studio · Mumbai / Lisbon</p>
      </div>
    </footer>
  );
}
