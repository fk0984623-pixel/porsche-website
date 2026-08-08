import { cn } from "@/lib/utils";

/**
 * Stylised side-view sports-car silhouette rendered with a gold gradient
 * stroke and a low dark fill.
 */
export default function CarSilhouette({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 900 260"
      fill="none"
      className={cn("drop-shadow-[0_0_60px_rgba(201,168,106,0.25)]", className)}
    >
      <defs>
        <linearGradient id="car-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a6a2f" />
          <stop offset="50%" stopColor="#e9d5a3" />
          <stop offset="100%" stopColor="#c9a86a" />
        </linearGradient>
        <linearGradient id="car-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16161c" />
          <stop offset="100%" stopColor="#050507" />
        </linearGradient>
      </defs>

      {/* Speed streak */}
      <path
        d="M120 150 C 300 130, 560 140, 780 178"
        stroke="url(#car-gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
        strokeDasharray="2 14"
      />

      {/* Body */}
      <path
        d="M 96 200
           C 96 168, 106 148, 132 134
           C 168 116, 210 110, 264 106
           L 322 78
           C 356 66, 414 64, 458 70
           C 502 76, 536 98, 576 102
           C 656 111, 726 136, 748 172
           C 760 192, 762 200, 764 206
           L 96 206 Z"
        fill="url(#car-body)"
        stroke="url(#car-gold)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Wheel arches */}
      <path
        d="M 130 206 A 44 44 0 0 1 218 206 Z"
        fill="#050507"
        stroke="url(#car-gold)"
        strokeWidth="1.4"
      />
      <path
        d="M 640 206 A 44 44 0 0 1 728 206 Z"
        fill="#050507"
        stroke="url(#car-gold)"
        strokeWidth="1.4"
      />
      {/* Wheels */}
      <circle cx="174" cy="206" r="34" fill="#050507" stroke="url(#car-gold)" strokeWidth="1.6" />
      <circle cx="684" cy="206" r="34" fill="#050507" stroke="url(#car-gold)" strokeWidth="1.6" />
      <circle cx="174" cy="206" r="13" fill="none" stroke="#8a6a2f" strokeWidth="1.2" />
      <circle cx="684" cy="206" r="13" fill="none" stroke="#8a6a2f" strokeWidth="1.2" />
    </svg>
  );
}