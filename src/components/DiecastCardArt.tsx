"use client";

import React, { useId } from "react";
import { DiecastCasting, SilhouetteType } from "@/types/casting";

interface DiecastCardArtProps {
  casting: DiecastCasting;
  compact?: boolean;
  size?: "sm" | "md" | "lg";
}

interface BodyShape {
  bodyPath: string;
  cabinPath: string;
  wingPath?: string;
  hoodPath?: string;
  headlightPath: string;
  taillightPath: string;
  wheelFrontX: number;
  wheelRearX: number;
  wheelY: number;
  wheelR: number;
}

const BODY_SHAPES: Record<SilhouetteType, BodyShape> = {
  gt3rs: {
    bodyPath:
      "M 24 114 L 28 96 Q 38 88 68 85 L 106 67 Q 134 62 178 66 L 222 83 Q 254 84 268 95 L 274 110 L 254 116 L 236 116 A 21 21 0 0 0 194 116 L 106 116 A 21 21 0 0 0 64 116 L 30 116 Z",
    cabinPath: "M 102 85 L 122 69 Q 150 67 176 70 L 204 85 Z",
    wingPath: "M 32 88 L 22 62 L 54 64 L 52 70 L 34 70 L 40 87 Z",
    hoodPath: "M 204 85 L 264 93 L 245 86 L 204 83 Z",
    headlightPath: "M 247 89 Q 261 90 267 96 L 252 97 Z",
    taillightPath: "M 27 97 L 42 97 L 40 102 L 26 102 Z",
    wheelFrontX: 215,
    wheelRearX: 85,
    wheelY: 114,
    wheelR: 19,
  },
  "skyline-r34": {
    bodyPath:
      "M 24 114 L 27 89 L 62 86 L 94 67 L 176 67 L 206 85 L 266 91 L 273 108 L 258 115 L 236 115 A 20 20 0 0 0 196 115 L 104 115 A 20 20 0 0 0 64 115 L 28 115 Z",
    cabinPath: "M 97 85 L 114 70 L 171 70 L 195 85 Z",
    wingPath: "M 27 89 L 25 69 L 54 69 L 52 75 L 35 75 L 36 88 Z",
    hoodPath: "M 205 85 L 260 91 L 245 88 L 205 84 Z",
    headlightPath: "M 253 93 L 269 94 L 269 100 L 251 100 Z",
    taillightPath: "M 27 92 L 38 92 L 38 99 L 26 99 Z",
    wheelFrontX: 216,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18.5,
  },
  "mclaren-f1": {
    bodyPath:
      "M 20 114 L 24 94 L 68 86 L 102 67 Q 145 62 184 72 L 218 86 L 272 98 L 277 110 L 254 115 L 234 115 A 20 20 0 0 0 194 115 L 102 115 A 20 20 0 0 0 62 115 L 24 115 Z",
    cabinPath: "M 98 85 L 116 69 Q 148 65 178 74 L 202 86 Z",
    wingPath: "M 22 93 L 18 73 L 48 74 L 46 79 L 29 79 L 32 92 Z",
    headlightPath: "M 248 96 L 268 100 L 264 105 L 244 101 Z",
    taillightPath: "M 23 96 L 38 96 L 37 101 L 22 101 Z",
    wheelFrontX: 214,
    wheelRearX: 82,
    wheelY: 114,
    wheelR: 18.5,
  },
  "ferrari-f40": {
    bodyPath:
      "M 22 114 L 25 90 L 66 86 L 102 68 L 166 68 L 204 86 L 269 97 L 275 110 L 254 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 26 115 Z",
    cabinPath: "M 100 85 L 116 71 L 164 71 L 192 85 Z",
    wingPath: "M 24 90 L 24 68 L 54 68 L 52 74 L 34 74 L 34 90 Z",
    headlightPath: "M 246 95 L 265 98 L 262 103 L 244 100 Z",
    taillightPath: "M 25 93 L 40 93 L 40 99 L 24 99 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18.5,
  },
  "rx7-fd": {
    bodyPath:
      "M 26 114 L 31 94 Q 56 87 86 85 L 114 68 Q 148 65 178 72 L 210 86 Q 252 90 270 100 L 273 111 L 252 115 L 234 115 A 20 20 0 0 0 194 115 L 106 115 A 20 20 0 0 0 66 115 L 30 115 Z",
    cabinPath: "M 105 84 L 124 71 Q 150 69 174 74 L 198 85 Z",
    wingPath: "M 32 91 L 27 75 L 54 76 L 52 81 L 38 81 L 41 90 Z",
    headlightPath: "M 248 96 L 266 99 L 262 104 L 245 101 Z",
    taillightPath: "M 30 96 L 47 95 L 47 100 L 29 101 Z",
    wheelFrontX: 214,
    wheelRearX: 86,
    wheelY: 114,
    wheelR: 18.5,
  },
  countach: {
    bodyPath:
      "M 24 114 L 27 91 L 78 82 L 138 66 L 182 68 L 216 84 L 274 101 L 275 111 L 252 115 L 234 115 A 20 20 0 0 0 194 115 L 106 115 A 20 20 0 0 0 66 115 L 28 115 Z",
    cabinPath: "M 110 83 L 141 69 L 179 71 L 204 84 Z",
    wingPath: "M 27 91 L 21 69 L 56 71 L 52 76 L 34 76 L 38 90 Z",
    headlightPath: "M 249 97 L 269 101 L 266 105 L 246 102 Z",
    taillightPath: "M 27 94 L 44 93 L 43 99 L 26 100 Z",
    wheelFrontX: 214,
    wheelRearX: 86,
    wheelY: 114,
    wheelR: 18.5,
  },
  "supra-mk4": {
    bodyPath:
      "M 26 114 L 30 93 Q 64 87 90 85 L 116 68 Q 150 65 182 72 L 212 86 Q 250 90 269 99 L 273 111 L 252 115 L 234 115 A 20 20 0 0 0 194 115 L 106 115 A 20 20 0 0 0 66 115 L 30 115 Z",
    cabinPath: "M 106 84 L 125 70 Q 152 68 176 74 L 199 85 Z",
    wingPath: "M 32 91 L 28 69 L 58 69 L 55 75 L 40 75 L 42 90 Z",
    headlightPath: "M 248 95 L 266 98 L 264 104 L 245 102 Z",
    taillightPath: "M 29 96 L 47 95 L 46 101 L 28 102 Z",
    wheelFrontX: 214,
    wheelRearX: 86,
    wheelY: 114,
    wheelR: 18.5,
  },
  gt40: {
    bodyPath:
      "M 22 114 L 27 92 L 76 86 L 116 68 Q 152 66 184 74 L 218 87 Q 252 91 271 101 L 274 111 L 252 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 26 115 Z",
    cabinPath: "M 110 85 L 124 71 Q 154 69 178 75 L 204 86 Z",
    headlightPath: "M 249 95 L 266 99 L 264 105 L 247 101 Z",
    taillightPath: "M 27 95 L 39 95 L 38 101 L 26 101 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18.5,
  },
  "bmw-e30": {
    bodyPath:
      "M 26 114 L 29 88 L 76 86 L 98 65 L 176 65 L 200 85 L 264 89 L 270 109 L 254 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 28 115 Z",
    cabinPath: "M 98 84 L 113 68 L 171 68 L 190 84 Z",
    wingPath: "M 30 88 L 28 76 L 52 76 L 50 86 Z",
    headlightPath: "M 254 91 L 268 92 L 268 99 L 254 99 Z",
    taillightPath: "M 28 91 L 41 91 L 41 98 L 28 98 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18.5,
  },
  gullwing: {
    bodyPath:
      "M 24 114 L 30 96 Q 58 85 96 83 L 122 66 Q 152 62 178 71 L 204 84 Q 246 86 268 97 L 272 110 L 252 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 28 115 Z",
    cabinPath: "M 104 83 L 126 68 Q 151 65 174 73 L 196 84 Z",
    headlightPath: "M 252 93 Q 266 94 268 100 L 252 100 Z",
    taillightPath: "M 29 97 L 41 96 L 41 101 L 29 102 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18,
  },
  "nsx-r": {
    bodyPath:
      "M 22 114 L 26 92 L 74 86 L 114 67 L 176 68 L 210 86 L 269 97 L 274 110 L 252 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 26 115 Z",
    cabinPath: "M 105 85 L 122 70 L 172 70 L 197 85 Z",
    wingPath: "M 27 91 L 25 76 L 52 77 L 50 86 Z",
    hoodPath: "M 210 86 L 262 96 L 240 90 L 210 85 Z",
    headlightPath: "M 248 95 L 267 98 L 265 103 L 246 100 Z",
    taillightPath: "M 26 93 L 44 93 L 44 98 L 26 98 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18.5,
  },
  "datsun-510": {
    bodyPath:
      "M 28 114 L 30 85 L 40 66 L 168 65 L 198 85 L 264 89 L 270 109 L 252 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 30 115 Z",
    cabinPath: "M 45 83 L 52 68 L 164 68 L 188 83 Z",
    headlightPath: "M 255 91 L 268 92 L 268 99 L 255 99 Z",
    taillightPath: "M 30 90 L 39 90 L 39 99 L 30 99 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18,
  },
  ae86: {
    bodyPath:
      "M 26 114 L 30 90 L 82 66 L 168 66 L 198 86 L 266 93 L 272 110 L 252 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 28 115 Z",
    cabinPath: "M 76 84 L 94 69 L 164 69 L 189 84 Z",
    hoodPath: "M 198 86 L 262 93 L 234 88 L 198 85 Z",
    headlightPath: "M 254 94 L 269 96 L 268 102 L 252 101 Z",
    taillightPath: "M 29 93 L 43 93 L 42 99 L 29 99 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18,
  },
  "porsche-935": {
    bodyPath:
      "M 18 114 L 22 92 L 64 85 L 102 67 Q 140 63 176 69 L 214 86 L 274 99 L 278 110 L 254 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 22 115 Z",
    cabinPath: "M 102 84 L 118 70 Q 144 67 170 72 L 198 85 Z",
    wingPath: "M 20 91 L 16 66 L 54 68 L 52 74 L 30 74 L 34 90 Z",
    headlightPath: "M 247 99 L 268 103 L 266 108 L 245 105 Z",
    taillightPath: "M 22 94 L 40 94 L 39 99 L 21 99 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 19,
  },
  "silvia-s15": {
    bodyPath:
      "M 24 114 L 28 90 L 66 86 L 98 67 L 172 67 L 204 85 L 266 93 L 274 110 L 254 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 28 115 Z",
    cabinPath: "M 98 84 L 115 70 L 167 70 L 192 84 Z",
    wingPath: "M 28 89 L 22 65 L 54 66 L 52 72 L 34 72 L 38 88 Z",
    headlightPath: "M 248 94 L 268 96 L 266 102 L 246 100 Z",
    taillightPath: "M 27 92 L 42 92 L 42 98 L 27 98 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18.5,
  },
  "pagani-zonda": {
    bodyPath:
      "M 20 114 L 25 94 L 74 87 L 112 67 Q 146 61 178 69 L 214 86 L 273 100 L 277 111 L 254 115 L 234 115 A 20 20 0 0 0 194 115 L 104 115 A 20 20 0 0 0 64 115 L 24 115 Z",
    cabinPath: "M 106 85 L 122 69 Q 148 65 174 72 L 198 85 Z",
    wingPath: "M 23 93 L 19 69 L 52 70 L 49 76 L 31 76 L 34 92 Z",
    headlightPath: "M 247 97 L 268 101 L 265 106 L 245 102 Z",
    taillightPath: "M 24 95 L 38 95 L 38 101 L 24 101 Z",
    wheelFrontX: 214,
    wheelRearX: 84,
    wheelY: 114,
    wheelR: 18.5,
  },
};

function WheelSvg({
  cx,
  cy,
  r,
  isRealRider,
  accentColor,
}: {
  cx: number;
  cy: number;
  r: number;
  isRealRider: boolean;
  accentColor: string;
}) {
  const rimR = isRealRider ? r * 0.68 : r * 0.72;
  return (
    <g>
      {/* Tire sidewall */}
      <circle cx={cx} cy={cy} r={r} fill="#090A0D" stroke="#27272A" strokeWidth="1.5" />
      {isRealRider && (
        <circle
          cx={cx}
          cy={cy}
          r={r - 2}
          fill="none"
          stroke="#1F2430"
          strokeWidth="1.5"
          strokeDasharray="3 2"
        />
      )}
      {/* Alloy lip */}
      <circle
        cx={cx}
        cy={cy}
        r={rimR}
        fill="#14171F"
        stroke={isRealRider ? accentColor : "#D4D4D8"}
        strokeWidth={isRealRider ? "1.8" : "1.4"}
      />
      {/* Brake rotor + caliper for Real Riders */}
      {isRealRider && (
        <g>
          <circle cx={cx} cy={cy} r={rimR * 0.65} fill="#27272A" />
          <path
            d={`M ${cx - rimR * 0.55} ${cy - 3} A ${rimR * 0.55} ${rimR * 0.55} 0 0 1 ${cx - 2} ${cy - rimR * 0.55}`}
            fill="none"
            stroke="#E11D48"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
      )}
      {/* Spokes */}
      {(isRealRider ? [0, 45, 90, 135, 180, 225, 270, 315] : [0, 72, 144, 216, 288]).map(
        (deg) => {
          const rad = (deg * Math.PI) / 180;
          const x2 = cx + Math.cos(rad) * (rimR - 1.5);
          const y2 = cy + Math.sin(rad) * (rimR - 1.5);
          return (
            <line
              key={deg}
              x1={cx}
              y1={cy}
              x2={x2}
              y2={y2}
              stroke={isRealRider ? "#D4D4D8" : "#F4F4F5"}
              strokeWidth={isRealRider ? "1.3" : "2.1"}
              strokeLinecap="round"
            />
          );
        }
      )}
      {/* Center cap */}
      <circle cx={cx} cy={cy} r={2.6} fill={isRealRider ? accentColor : "#A1A1AA"} />
    </g>
  );
}

export function DiecastCardArt({
  casting,
  compact = false,
  size = "md",
}: DiecastCardArtProps) {
  const uid = useId().replace(/:/g, "");
  const shape = BODY_SHAPES[casting.silhouette] ?? BODY_SHAPES.gt3rs;
  const isRealRider = casting.wheelType === "Real Riders";

  const heightClass = compact
    ? "h-20 w-28"
    : size === "lg"
      ? "h-64 sm:h-72 w-full"
      : "h-48 w-full";

  const seriesRibbonColor =
    casting.series === "RLC Exclusive"
      ? "from-[#E11D48] via-[#FB7185] to-[#F59E0B]"
      : casting.series === "Super Treasure Hunt"
        ? "from-[#F59E0B] via-[#FDE047] to-[#D97706]"
        : casting.series === "Car Culture"
          ? "from-zinc-400 via-zinc-200 to-zinc-500"
          : "from-sky-500 via-cyan-400 to-blue-600";

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-white/10 bg-[#0D0F14] select-none ${heightClass}`}
    >
      {/* Pit-lane brushed metal & spectraflame ambient radial glow */}
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 55% 48%, ${casting.primaryColor}55 0%, ${casting.secondaryColor}22 40%, #090A0E 85%)`,
        }}
      />

      {/* Micro telemetry grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: compact ? "12px 12px" : "20px 20px",
        }}
      />

      {/* Top Foil Series Stripe */}
      <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r ${seriesRibbonColor}`} />

      {!compact && (
        <>
          {/* Blister Card Top Metadata */}
          <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-[10px] font-mono tracking-wider text-zinc-400 z-10">
            <span className="inline-flex items-center gap-1.5 rounded bg-black/55 px-1.5 py-0.5 border border-white/10 text-zinc-200">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: casting.accentColor }}
              />
              {casting.cardNumber}
            </span>
            <span className="rounded bg-black/55 px-1.5 py-0.5 border border-white/10 uppercase text-zinc-300">
              1:64 // {casting.year}
            </span>
          </div>

          {/* Series Watermark */}
          <div className="absolute top-9 left-3 text-[11px] font-mono uppercase tracking-[0.2em] text-white/10 font-bold pointer-events-none">
            {casting.series}
          </div>
        </>
      )}

      {/* Bespoke 1:64 Diecast Car SVG */}
      <svg
        viewBox="0 0 300 155"
        className="relative z-10 h-full w-full drop-shadow-[0_10px_14px_rgba(0,0,0,0.85)]"
        aria-label={casting.name}
      >
        <defs>
          <linearGradient id={`paint-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={casting.primaryColor} />
            <stop offset="52%" stopColor={casting.primaryColor} stopOpacity="0.92" />
            <stop offset="100%" stopColor={casting.secondaryColor} stopOpacity="0.88" />
          </linearGradient>

          <linearGradient id={`sheen-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          <linearGradient id={`glass-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#090B10" stopOpacity="0.92" />
          </linearGradient>

          <clipPath id={`bodyClip-${uid}`}>
            <path d={shape.bodyPath} />
          </clipPath>
        </defs>

        {/* Pit-lane asphalt shadow + red/gold curbing line */}
        <line
          x1="22"
          y1="134"
          x2="278"
          y2="134"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1"
        />
        <ellipse cx="150" cy="133" rx="112" ry="6" fill="rgba(0,0,0,0.75)" />

        {/* Rear Wing if present */}
        {shape.wingPath && (
          <path
            d={shape.wingPath}
            fill={casting.secondaryColor}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="0.9"
          />
        )}

        {/* Main Die-Cast Body */}
        <path
          d={shape.bodyPath}
          fill={`url(#paint-${uid})`}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1.2"
        />

        {/* Livery Overlays clipped to body */}
        <g clipPath={`url(#bodyClip-${uid})`}>
          {casting.livery === "gulf-heritage" && (
            <>
              <rect x="20" y="96" width="265" height="22" fill={casting.secondaryColor} opacity="0.9" />
              <rect x="20" y="94" width="265" height="2" fill="#0F172A" />
            </>
          )}
          {casting.livery === "racing-stripes" && (
            <>
              <rect x="18" y="97" width="265" height="5" fill={casting.accentColor} opacity="0.9" />
              <rect x="18" y="104" width="265" height="2.5" fill={casting.secondaryColor} opacity="0.9" />
            </>
          )}
          {casting.livery === "twin-stripe" && (
            <>
              <rect x="18" y="95" width="265" height="3.5" fill={casting.secondaryColor} opacity="0.92" />
              <rect x="18" y="100" width="265" height="2" fill={casting.accentColor} opacity="0.95" />
            </>
          )}
          {casting.livery === "dtm-tri-stripe" && (
            <>
              <polygon points="55,120 95,62 110,62 70,120" fill="#2563EB" opacity="0.9" />
              <polygon points="70,120 110,62 122,62 82,120" fill="#1E3A8A" opacity="0.9" />
              <polygon points="82,120 122,62 135,62 95,120" fill="#E11D48" opacity="0.9" />
            </>
          )}
          {casting.livery === "jdm-tuner" && (
            <>
              <polygon points="40,104 185,95 190,106 45,112" fill={casting.secondaryColor} opacity="0.72" />
              <line x1="45" y1="101" x2="215" y2="92" stroke={casting.accentColor} strokeWidth="2.2" />
            </>
          )}
          {casting.livery === "carbon-hood" && shape.hoodPath && (
            <path d={shape.hoodPath} fill="#18181B" opacity="0.92" />
          )}
          {/* Spectraflame metallic highlight sweep */}
          <polygon points="45,60 155,60 115,122 10,122" fill={`url(#sheen-${uid})`} />
        </g>

        {/* Side window glasshouse */}
        <path
          d={shape.cabinPath}
          fill={`url(#glass-${uid})`}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="0.9"
        />
        {/* B-pillar detail */}
        <line
          x1="145"
          y1="70"
          x2="142"
          y2="84"
          stroke="rgba(15,18,24,0.8)"
          strokeWidth="2.2"
        />

        {/* Door shut-line & intake detail */}
        <path
          d="M 116 86 L 116 108 L 178 108 L 182 87"
          fill="none"
          stroke="rgba(0,0,0,0.38)"
          strokeWidth="1"
        />

        {/* Headlight & Taillight tampos */}
        <path d={shape.headlightPath} fill="#F8FAFC" opacity="0.95" />
        <path d={shape.taillightPath} fill="#E11D48" opacity="0.95" />

        {/* Wheel Wells */}
        <circle cx={shape.wheelRearX} cy={shape.wheelY} r={shape.wheelR + 3.5} fill="#07080B" />
        <circle cx={shape.wheelFrontX} cy={shape.wheelY} r={shape.wheelR + 3.5} fill="#07080B" />

        {/* Wheels */}
        <WheelSvg
          cx={shape.wheelRearX}
          cy={shape.wheelY}
          r={shape.wheelR}
          isRealRider={isRealRider}
          accentColor={casting.accentColor}
        />
        <WheelSvg
          cx={shape.wheelFrontX}
          cy={shape.wheelY}
          r={shape.wheelR}
          isRealRider={isRealRider}
          accentColor={casting.accentColor}
        />
      </svg>

      {!compact && (
        <>
          {/* Blister Pack Gloss Reflection */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.08]" />
          {/* Bottom Chassis Stamp */}
          <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-zinc-400 z-10">
            <span className="truncate max-w-[65%]">{casting.paintFinish}</span>
            <span
              className={`px-1.5 py-0.5 rounded border text-[9px] uppercase tracking-wider ${
                isRealRider
                  ? "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#FBBF24]"
                  : "border-white/15 bg-white/5 text-zinc-300"
              }`}
            >
              {casting.wheelType}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
