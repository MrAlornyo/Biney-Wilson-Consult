import { MoveHorizontal } from 'lucide-react';
import { useState } from 'react';
import { SafeImage } from './SafeImage';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Fabrication & Site Preparation',
  afterLabel = 'Completed Architectural Work',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-3">
      <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#171717] select-none border border-[#B8B6B0]/40">
        <SafeImage
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <SafeImage
            src={beforeImage}
            alt={beforeLabel}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        {/* Vertical hairline divider */}
        <div
          className="absolute top-0 bottom-0 w-px bg-[#F5F3EF] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-[#171717] border border-[#F5F3EF]/80 text-[#F5F3EF] flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare fabrication or before state with completed installation"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <div className="flex items-center justify-between text-xs font-sans text-[#171717]/70">
        <span>{beforeLabel}</span>
        <span className="font-mono tabular-nums text-[#1B4D38]">Drag slider · {position}%</span>
        <span>{afterLabel}</span>
      </div>
    </div>
  );
}
