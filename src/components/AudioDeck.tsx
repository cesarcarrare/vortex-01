import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface AudioDeckProps {
  src?: string;
  title?: string;
}

export function AudioDeck({
  src = `${import.meta.env.BASE_URL}audio/track.mp3`,
  title = 'VORTEX.01 // AMBIENT DECK',
}: AudioDeckProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.45);
  const [muted, setMuted] = useState(false);
  const [missingFile, setMissingFile] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = muted ? 0 : volume;
  }, [volume, muted]);

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      setMissingFile(false);
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setMissingFile(true);
    }
  };

  return (
    <aside
      aria-label="Controle de áudio ambiente"
      className="fixed right-4 bottom-4 z-40 border border-[#605D5B]/60 bg-[#0B0C0D]/95 backdrop-blur-md"
    >
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="none"
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setMissingFile(true);
        }}
      />

      <div className="flex items-center gap-3 px-3 py-2.5">
        <button
          type="button"
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pausar música' : 'Tocar música'}
          className={`flex h-9 w-9 shrink-0 items-center justify-center transition-colors duration-150 ${
            isPlaying
              ? 'bg-[#FA5F05] text-[#0B0C0D]'
              : 'bg-[#131517] text-[#F6F6F6] hover:bg-[#FA5F05] hover:text-[#0B0C0D]'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-[1px]" aria-hidden="true" />
          )}
        </button>

        <div className="min-w-[148px]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[12px] font-medium text-[#F6F6F6]">
              {title}
            </span>
            <span
              className="flex h-3 items-end gap-[2px]"
              aria-hidden="true"
            >
              <span
                className={`w-[2px] transition-opacity duration-150 ${
                  isPlaying
                    ? 'h-3 bg-[#FA5F05] opacity-100'
                    : 'h-1 bg-[#605D5B] opacity-60'
                }`}
              />
              <span
                className={`w-[2px] transition-opacity duration-150 ${
                  isPlaying
                    ? 'h-2 bg-[#FA5F05] opacity-100'
                    : 'h-1.5 bg-[#605D5B] opacity-60'
                }`}
              />
              <span
                className={`w-[2px] transition-opacity duration-150 ${
                  isPlaying
                    ? 'h-2.5 bg-[#FA5F05] opacity-100'
                    : 'h-1 bg-[#605D5B] opacity-60'
                }`}
              />
            </span>
          </div>

          {missingFile ? (
            <p className="mt-0.5 font-mono text-[11px] text-[#FA5F05]">
              Faixa indisponível em /audio/track.mp3
            </p>
          ) : (
            <div className="mt-1.5 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setMuted((prev) => !prev)}
                aria-label={muted ? 'Ativar som' : 'Silenciar som'}
                className="text-[#A1A1AA] transition-colors duration-150 hover:text-[#F6F6F6]"
              >
                {muted || volume === 0 ? (
                  <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={muted ? 0 : volume}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setVolume(next);
                  if (next > 0 && muted) setMuted(false);
                }}
                aria-label="Volume da música"
                className="h-1 w-24 cursor-pointer accent-[#FA5F05]"
              />
              <span className="font-mono text-[11px] text-[#A1A1AA] tabular-nums">
                {Math.round((muted ? 0 : volume) * 100)}%
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
