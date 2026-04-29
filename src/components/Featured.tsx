import { Play } from 'lucide-react';

export default function Featured() {
  return (
    <section id="featured" className="bg-black py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4 text-center">
          Now Showing
        </p>
        <h2 className="font-serif-display text-5xl md:text-6xl text-white text-center mb-12 italic">
          Saltwater
        </h2>

        <div className="relative aspect-video rounded-2xl overflow-hidden liquid-glass">
          <img
            src="https://picsum.photos/seed/saltwater-still/1600/900"
            alt="Saltwater still"
            className="absolute inset-0 w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              className="liquid-glass rounded-full p-6 text-white hover:bg-white/10 transition-colors"
              aria-label="Play Saltwater"
            >
              <Play size={32} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-12 max-w-3xl mx-auto">
          {[
            { label: 'Year', value: '2025' },
            { label: 'Format', value: '35mm · 18 min' },
            { label: 'Premiere', value: "Sundance '26" },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-2">{label}</p>
              <p className="text-white font-serif-display text-xl">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
