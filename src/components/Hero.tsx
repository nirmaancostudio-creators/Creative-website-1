import { useRef, useEffect } from 'react';
import { ArrowRight, AtSign, Video, Mail } from 'lucide-react';

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const animationFrameRef = useRef<number>(0);
  const fadingOutRef = useRef(false);

  function fadeTo(targetOpacity: number, durationMs: number) {
    const video = videoRef.current;
    if (!video) return;
    cancelAnimationFrame(animationFrameRef.current);
    const startOpacity = parseFloat(video.style.opacity || '0');
    const startTime = performance.now();
    function step(now: number) {
      const progress = Math.min((now - startTime) / durationMs, 1);
      video!.style.opacity = String(startOpacity + (targetOpacity - startOpacity) * progress);
      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(step);
      }
    }
    animationFrameRef.current = requestAnimationFrame(step);
  }

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.style.opacity = '0';

    const onLoaded = () => fadeTo(1, 500);

    const onTimeUpdate = () => {
      if (video.duration && video.duration - video.currentTime <= 0.55 && !fadingOutRef.current) {
        fadingOutRef.current = true;
        fadeTo(0, 500);
      }
    };

    const onEnded = () => {
      video.style.opacity = '0';
      setTimeout(() => {
        video.currentTime = 0;
        video.play();
        fadingOutRef.current = false;
        fadeTo(1, 500);
      }, 100);
    };

    video.addEventListener('loadeddata', onLoaded);
    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('ended', onEnded);

    return () => {
      cancelAnimationFrame(animationFrameRef.current);
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  const handleEmailSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    console.log('Email submitted:', email);
    form.reset();
  };

  return (
    <section className="min-h-screen bg-black overflow-hidden relative flex flex-col">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover translate-y-[17%]"
        style={{ opacity: 0 }}
        muted
        autoPlay
        playsInline
        loop={false}
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_115001_bcdaa3b4-03de-47e7-ad63-ae3e392c32d4.mp4"
      />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[20%]">
        <h1 className="text-5xl md:text-6xl lg:text-7xl text-white mb-8 tracking-tight whitespace-nowrap font-serif-display">
          For those who watch twice.
        </h1>

        <div className="max-w-xl w-full space-y-4">
          <form
            onSubmit={handleEmailSubmit}
            className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3"
          >
            <input
              name="email"
              type="email"
              placeholder="your@email.com — for first looks"
              className="text-white placeholder:text-white/40 text-base bg-transparent outline-none flex-1 min-w-0"
            />
            <button
              type="submit"
              className="bg-white rounded-full p-3 text-black flex-shrink-0 hover:bg-white/90 transition-colors"
            >
              <ArrowRight size={20} />
            </button>
          </form>

          <p className="text-white text-sm leading-relaxed px-4">
            Independent films, commercials, and the occasional music video. New work surfaces here first.
          </p>
        </div>

        <a
          href="#featured"
          className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors mt-8 inline-block"
        >
          View Reel
        </a>
      </div>

      <div className="relative z-10 flex justify-center gap-4 pb-12">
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
    </section>
  );
}
