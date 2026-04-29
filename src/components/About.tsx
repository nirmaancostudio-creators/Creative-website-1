export default function About() {
  return (
    <section id="about" className="bg-black py-32 px-6">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-2">
          <div className="rounded-2xl overflow-hidden aspect-[3/4]">
            <img
              src="https://picsum.photos/seed/parth-portrait/600/800"
              alt="Parth"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-3">
          <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4">About</p>
          <h2 className="font-serif-display text-4xl md:text-5xl text-white mb-8 leading-tight">
            I make films about the things people don't say out loud.
          </h2>
          <div className="space-y-4 text-white/70 text-base leading-relaxed">
            <p>
              Parth is a director based between Mumbai and Lisbon. His work has screened at Sundance,
              Rotterdam, and the Marrakech International Film Festival, and he was named one of
              Filmmaker Magazine's 25 New Faces in 2024.
            </p>
            <p>
              He shoots on film whenever the budget allows and sometimes when it doesn't.
              Represented by Anonymous Content for commercials.
            </p>
          </div>
          <p className="flex flex-wrap gap-6 mt-10 items-center text-white/40 text-sm font-serif-display italic">
            Sundance · Rotterdam · A24 · Patagonia · Apple · The New York Times
          </p>
        </div>
      </div>
    </section>
  );
}
