import { films } from '../data/films';

export default function Work() {
  return (
    <section id="work" className="bg-black py-32 px-6">
      <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4 text-center">
        Selected Work
      </p>
      <h2 className="font-serif-display text-4xl md:text-5xl text-white text-center mb-20">
        A decade of frames.
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {films.map((film) => (
          <div
            key={film.id}
            className="group relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer"
          >
            <img
              src={film.image}
              alt={film.title}
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-white/60 text-xs tracking-widest uppercase mb-2">
                {film.year} · {film.category}
              </p>
              <h3 className="font-serif-display text-2xl md:text-3xl text-white">
                {film.title}
              </h3>
              <p className="text-white/70 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {film.synopsis}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
