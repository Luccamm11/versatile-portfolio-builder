import { useState } from 'react';
import { Play } from 'lucide-react';

interface YouTubeFacadeProps {
  videoId: string;
  title: string;
  heading?: string;
}

const YouTubeFacade = ({ videoId, title, heading = 'Veja em vídeo' }: YouTubeFacadeProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnailUrl = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

  return (
    <section className="py-10 md:py-12 bg-white dark:bg-slate-900/40 border-t border-[#d0d5dd]/70 dark:border-slate-800">
      <div className="container-page">
        <div className="max-w-3xl space-y-4">
          <h2 className="text-[24px] md:text-[30px] leading-[1.2] font-bold text-[#101828] dark:text-white">
            {heading}
          </h2>

          <div className="relative aspect-video w-full overflow-hidden rounded-[20px] border border-[#d0d5dd] dark:border-slate-800 bg-[#0f172a] shadow-sm">
            {isPlaying ? (
              <iframe
                src={embedUrl}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <button
                type="button"
                onClick={() => setIsPlaying(true)}
                aria-label={`Reproduzir vídeo: ${title}`}
                className="group relative h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123c69]"
              >
                <img
                  src={thumbnailUrl}
                  alt={title}
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-[#101828]/25 group-hover:bg-[#101828]/35 transition-colors flex items-center justify-center">
                  <span className="inline-flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-[#123c69] group-hover:bg-[#0f2f56] text-white shadow-xl border-2 border-white/90 transition-transform duration-200 group-hover:scale-105">
                    <Play size={28} className="ml-1 fill-white" aria-hidden="true" />
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default YouTubeFacade;
