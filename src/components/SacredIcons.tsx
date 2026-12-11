import React from 'react';
import type { SacredIconType } from '../types/biodata';

interface IconProps {
  type: SacredIconType;
  color?: string;
  size?: number;
}

export const SacredIcon: React.FC<IconProps> = ({
  type,
  color = '#b45309',
  size = 44,
}) => {
  if (type === 'none') return null;

  if (type === 'ganesh') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Shri Ganesh Shahi"
      >
        {/* Subtle Sacred Halo */}
        <path
          d="M20 50A30 30 0 0 1 80 50"
          stroke={color}
          strokeWidth="1.6"
          strokeDasharray="3 3"
          opacity="0.45"
        />
        {/* Layered 3-Tier Crown / Mukut */}
        <path
          d="M50 7L44 15H56L50 7Z"
          fill={color}
        />
        <path
          d="M39 17H61L57 22H43L39 17Z"
          fill={color}
          opacity="0.88"
        />
        <path
          d="M35 23C42 19 58 19 65 23"
          stroke={color}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="50" cy="6" r="2.6" fill={color} />
        {/* Chandra Tilak */}
        <path
          d="M50 26V35M45 31C48 34 52 34 55 31"
          stroke={color}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Left & Right Ornate Ears */}
        <path
          d="M35 28C22 27 14 38 17 50C19 58 28 60 35 54"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill={color}
          fillOpacity="0.14"
        />
        <path
          d="M65 28C78 27 86 38 83 50C81 58 72 60 65 54"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          fill={color}
          fillOpacity="0.14"
        />
        {/* Forehead & Graceful Trunk */}
        <path
          d="M36 25C43 21 57 21 64 25C68 33 67 45 60 52C55 57 53 63 55 70C57 77 66 79 70 73C72 70 70 66 67 67"
          stroke={color}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M36 25C32 35 34 48 41 55C45 59 46 66 47 73C48 80 54 85 63 85C72 85 78 78 77 69"
          stroke={color}
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        {/* Eyes */}
        <circle cx="42" cy="40" r="2.2" fill={color} />
        <circle cx="58" cy="40" r="2.2" fill={color} />
        {/* Lotus Base */}
        <path
          d="M28 89C39 94 61 94 72 89"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M42 88C46 84 54 84 58 88"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'ganesh-calligraphy') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Shri Ganesh Calligraphy"
      >
        {/* Calligraphic Crown Arc */}
        <path
          d="M36 16C45 9 57 9 66 16"
          stroke={color}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <path
          d="M42 11C47 6 55 6 60 11"
          stroke={color}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Tilak Dot & Flame */}
        <path
          d="M50 20C48 25 48 29 50 32C52 29 52 25 50 20Z"
          fill={color}
        />
        {/* Sweeping Single-Stroke Forehead & Trunk */}
        <path
          d="M28 32C40 20 64 21 67 36C69 47 56 54 51 62C46 70 49 82 61 83C71 84 77 77 75 68C74 63 69 62 67 66"
          stroke={color}
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Stylized Ears */}
        <path
          d="M30 34C18 35 14 48 22 57C27 62 34 59 35 52"
          stroke={color}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        <path
          d="M68 33C80 33 85 45 78 54C74 59 68 58 66 53"
          stroke={color}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
        {/* Auspicious Swirl Accent */}
        <path
          d="M32 76C37 86 48 92 64 91"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    );
  }

  if (type === 'ganesh-leaf') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Shri Ganesh Leaf Art"
      >
        {/* Top Paan / Mango Leaf Crown */}
        <path
          d="M50 7C41 16 41 25 50 30C59 25 59 16 50 7Z"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="2.6"
        />
        <circle cx="50" cy="20" r="2.2" fill={color} />
        {/* Left Betel-Leaf Ear */}
        <path
          d="M36 33C20 26 12 39 18 52C23 62 34 60 39 49C39 42 38 37 36 33Z"
          fill={color}
          fillOpacity="0.18"
          stroke={color}
          strokeWidth="2.6"
        />
        {/* Right Betel-Leaf Ear */}
        <path
          d="M64 33C80 26 88 39 82 52C77 62 66 60 61 49C61 42 62 37 64 33Z"
          fill={color}
          fillOpacity="0.18"
          stroke={color}
          strokeWidth="2.6"
        />
        {/* Central Trunk Leaf Curve */}
        <path
          d="M40 34C46 28 56 28 60 36C63 44 55 54 53 64C51 73 59 80 68 76C73 74 75 68 72 64"
          stroke={color}
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        {/* Eyes & Tilak */}
        <path d="M41 42C43 40 45 40 47 42" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M53 42C55 40 57 40 59 42" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        {/* Base Leaf Swirl */}
        <path
          d="M32 84C42 90 58 90 70 84"
          stroke={color}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'ganesh-mandala') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Shri Ganesh Mandala"
      >
        {/* Outer Mandala Circle & Petals */}
        <circle cx="50" cy="50" r="44" stroke={color} strokeWidth="1.8" opacity="0.5" />
        <circle
          cx="50"
          cy="50"
          r="39"
          stroke={color}
          strokeWidth="1.5"
          strokeDasharray="4 3"
          opacity="0.7"
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <circle
            key={deg}
            cx="50"
            cy="6"
            r="2.2"
            fill={color}
            transform={`rotate(${deg} 50 50)`}
          />
        ))}
        {/* Crown */}
        <path d="M50 18L44 25H56L50 18Z" fill={color} />
        <path d="M40 27H60" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        {/* Ears */}
        <path
          d="M38 32C28 32 23 41 26 49C28 55 34 55 39 50"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill={color}
          fillOpacity="0.14"
        />
        <path
          d="M62 32C72 32 77 41 74 49C72 55 66 55 61 50"
          stroke={color}
          strokeWidth="2.5"
          strokeLinecap="round"
          fill={color}
          fillOpacity="0.14"
        />
        {/* Head & Trunk */}
        <path
          d="M40 30C45 27 55 27 60 30C63 36 62 46 56 51C52 55 51 61 54 67C56 72 63 72 65 67"
          stroke={color}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M40 30C37 38 38 48 44 54C47 57 48 63 49 69C50 75 56 79 64 78"
          stroke={color}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        {/* Tilak & Eyes */}
        <path d="M50 32V38" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="44" cy="42" r="1.8" fill={color} />
        <circle cx="56" cy="42" r="1.8" fill={color} />
      </svg>
    );
  }

  if (type === 'om') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Om"
      >
        <circle
          cx="50"
          cy="50"
          r="43"
          stroke={color}
          strokeWidth="2"
          strokeDasharray="4 4"
          opacity="0.45"
        />
        <text
          x="50"
          y="67"
          textAnchor="middle"
          fill={color}
          fontSize="56"
          fontWeight="700"
          fontFamily="Noto Serif Devanagari, serif"
        >
          ॐ
        </text>
      </svg>
    );
  }

  if (type === 'kalash') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Mangal Kalash"
      >
        {/* Leaves */}
        <path
          d="M50 38C45 25 32 20 24 23C32 28 38 35 42 40"
          stroke={color}
          strokeWidth="2.5"
          fill={color}
          fillOpacity="0.18"
        />
        <path
          d="M50 38C55 25 68 20 76 23C68 28 62 35 58 40"
          stroke={color}
          strokeWidth="2.5"
          fill={color}
          fillOpacity="0.18"
        />
        {/* Coconut */}
        <ellipse
          cx="50"
          cy="32"
          rx="12"
          ry="14"
          fill={color}
          fillOpacity="0.22"
          stroke={color}
          strokeWidth="2.8"
        />
        {/* Neck */}
        <path
          d="M36 42H64L59 49H41L36 42Z"
          fill={color}
          fillOpacity="0.3"
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Pot body */}
        <path
          d="M41 49C28 56 26 74 36 84C42 90 58 90 64 84C74 74 72 56 59 49Z"
          fill={color}
          fillOpacity="0.14"
          stroke={color}
          strokeWidth="3"
        />
        {/* Swastik mark inside pot */}
        <path
          d="M50 61V75M43 68H57M50 61H55M57 68V73M50 75H45M43 68V63"
          stroke={color}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Base */}
        <path
          d="M36 90H64"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // swastik
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Swastik"
    >
      <circle cx="50" cy="50" r="42" stroke={color} strokeWidth="2" opacity="0.35" />
      <path
        d="M50 22V78M22 50H78M50 22H72M78 50V72M50 78H28M22 50V28"
        stroke={color}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="37" cy="37" r="3" fill={color} />
      <circle cx="63" cy="37" r="3" fill={color} />
      <circle cx="37" cy="63" r="3" fill={color} />
      <circle cx="63" cy="63" r="3" fill={color} />
    </svg>
  );
};

export const CornerFlourish: React.FC<{
  color: string;
  position: 'tl' | 'tr' | 'bl' | 'br';
  size?: number;
}> = ({ color, position, size = 76 }) => {
  const transforms: Record<typeof position, string> = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };
  const posClasses: Record<typeof position, string> = {
    tl: 'top-3 left-3',
    tr: 'top-3 right-3',
    bl: 'bottom-3 left-3',
    br: 'bottom-3 right-3',
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`pointer-events-none absolute ${posClasses[position]}`}
      style={{ transform: transforms[position] }}
    >
      <path
        d="M4 4H92M4 4V92"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M12 12H62M12 12V62"
        stroke={color}
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Traditional Kairi / Paisley motif */}
      <path
        d="M14 14C34 14 42 28 34 38C28 45 14 40 14 14Z"
        fill={color}
        fillOpacity="0.18"
        stroke={color}
        strokeWidth="1.6"
      />
      <circle cx="24" cy="24" r="3" fill={color} opacity="0.85" />
      <path
        d="M44 12C52 18 58 18 66 12"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M12 44C18 52 18 58 12 66"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="72" cy="12" r="2.2" fill={color} />
      <circle cx="12" cy="72" r="2.2" fill={color} />
    </svg>
  );
};

export const FloralCorner: React.FC<{
  color: string;
  secondaryColor?: string;
  position: 'tl' | 'tr' | 'bl' | 'br';
  size?: number;
}> = ({ color, secondaryColor = '#15803d', position, size = 95 }) => {
  const transforms: Record<typeof position, string> = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };
  const posClasses: Record<typeof position, string> = {
    tl: 'top-2 left-2',
    tr: 'top-2 right-2',
    bl: 'bottom-2 left-2',
    br: 'bottom-2 right-2',
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      className={`pointer-events-none absolute ${posClasses[position]}`}
      style={{ transform: transforms[position] }}
    >
      {/* Leaves */}
      <path
        d="M18 18C38 14 55 24 62 34C44 36 28 30 18 18Z"
        fill={secondaryColor}
        fillOpacity="0.18"
        stroke={secondaryColor}
        strokeWidth="1.3"
      />
      <path
        d="M18 18C14 38 24 55 34 62C36 44 30 28 18 18Z"
        fill={secondaryColor}
        fillOpacity="0.18"
        stroke={secondaryColor}
        strokeWidth="1.3"
      />
      {/* Blossom petals */}
      <circle cx="24" cy="24" r="10" fill={color} fillOpacity="0.22" stroke={color} strokeWidth="1.5" />
      <circle cx="16" cy="24" r="6" fill={color} fillOpacity="0.18" />
      <circle cx="24" cy="16" r="6" fill={color} fillOpacity="0.18" />
      <circle cx="24" cy="24" r="3.5" fill={color} />
      {/* Buds */}
      <circle cx="54" cy="18" r="4" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.2" />
      <circle cx="18" cy="54" r="4" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.2" />
      <path d="M35 20Q60 12 88 16" stroke={secondaryColor} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      <path d="M20 35Q12 60 16 88" stroke={secondaryColor} strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
    </svg>
  );
};

export const OrnamentalDivider: React.FC<{ color: string; width?: number }> = ({
  color,
  width = 240,
}) => (
  <svg
    width={width}
    height="18"
    viewBox="0 0 240 18"
    fill="none"
    className="mx-auto"
  >
    <line x1="6" y1="9" x2="95" y2="9" stroke={color} strokeWidth="1.2" opacity="0.6" />
    <line x1="145" y1="9" x2="234" y2="9" stroke={color} strokeWidth="1.2" opacity="0.6" />
    <path
      d="M120 2L127 9L120 16L113 9L120 2Z"
      fill={color}
      fillOpacity="0.25"
      stroke={color}
      strokeWidth="1.4"
    />
    <circle cx="104" cy="9" r="2.2" fill={color} />
    <circle cx="136" cy="9" r="2.2" fill={color} />
  </svg>
);

export const ToranGarland: React.FC<{ accentColor?: string }> = ({
  accentColor = '#b91c1c',
}) => {
  const swags = [0, 1, 2, 3, 4, 5, 6];
  return (
    <svg
      viewBox="0 0 740 48"
      className="w-full h-[38px] pointer-events-none"
      preserveAspectRatio="none"
    >
      {/* Top string */}
      <line x1="0" y1="4" x2="740" y2="4" stroke="#b45309" strokeWidth="2" />
      {swags.map((idx) => {
        const x0 = idx * 105 + 4;
        const xm = x0 + 52;
        const x1 = x0 + 105;
        return (
          <g key={idx}>
            {/* Mango leaves */}
            <path
              d={`M${x0 + 22} 5 Q${x0 + 26} 26 ${x0 + 32} 33 Q${x0 + 36} 22 ${x0 + 32} 5 Z`}
              fill="#15803d"
              opacity="0.85"
            />
            <path
              d={`M${x1 - 22} 5 Q${x1 - 26} 26 ${x1 - 32} 33 Q${x1 - 36} 22 ${x1 - 32} 5 Z`}
              fill="#166534"
              opacity="0.85"
            />
            {/* Swag flower arc */}
            <path
              d={`M${x0} 5 Q${xm} 36 ${x1} 5`}
              stroke="#ea580c"
              strokeWidth="2.5"
              fill="none"
            />
            {/* Marigold blossoms */}
            <circle cx={x0 + 16} cy="15" r="5" fill="#f59e0b" stroke="#d97706" strokeWidth="1" />
            <circle cx={xm} cy="22" r="6.5" fill="#f97316" stroke={accentColor} strokeWidth="1.2" />
            <circle cx={xm} cy="22" r="2.5" fill="#fef08a" />
            <circle cx={x1 - 16} cy="15" r="5" fill="#f59e0b" stroke="#d97706" strokeWidth="1" />
            {/* Hanging kumkum/pearl drop */}
            <line x1={xm} y1="29" x2={xm} y2="39" stroke={accentColor} strokeWidth="1.4" />
            <circle cx={xm} cy="41" r="3" fill={accentColor} />
          </g>
        );
      })}
    </svg>
  );
};

export const MarathaArchHeader: React.FC<{ color: string; goldColor?: string }> = ({
  color,
  goldColor = '#b45309',
}) => (
  <svg
    viewBox="0 0 720 68"
    className="w-full h-[54px] pointer-events-none"
    preserveAspectRatio="none"
  >
    {/* Cusped Royal Palace Arch */}
    <path
      d="M12 66 L12 36 Q12 18 45 18 Q95 18 135 12 Q185 6 235 14 Q295 22 360 4 Q425 22 485 14 Q535 6 585 12 Q625 18 675 18 Q708 18 708 36 L708 66"
      fill="none"
      stroke={color}
      strokeWidth="2.6"
    />
    <path
      d="M20 66 L20 40 Q20 24 52 24 Q100 24 140 18 Q188 12 238 20 Q298 28 360 11 Q422 28 482 20 Q532 12 580 18 Q620 24 668 24 Q700 24 700 40 L700 66"
      fill="none"
      stroke={goldColor}
      strokeWidth="1.2"
    />
    <circle cx="360" cy="4" r="3.5" fill={goldColor} />
  </svg>
);

export const LotusCorner: React.FC<{
  color: string;
  goldColor?: string;
  position: 'tl' | 'tr' | 'bl' | 'br';
  size?: number;
}> = ({ color, goldColor = '#d97706', position, size = 76 }) => {
  const transforms: Record<typeof position, string> = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };
  const posClasses: Record<typeof position, string> = {
    tl: 'top-3 left-3',
    tr: 'top-3 right-3',
    bl: 'bottom-3 left-3',
    br: 'bottom-3 right-3',
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`pointer-events-none absolute ${posClasses[position]}`}
      style={{ transform: transforms[position] }}
    >
      <path d="M6 6H78M6 6V78" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      {/* Lotus flower */}
      <path
        d="M16 16C26 12 38 18 42 28C32 32 20 26 16 16Z"
        fill={goldColor}
        fillOpacity="0.22"
        stroke={goldColor}
        strokeWidth="1.4"
      />
      <path
        d="M16 16C12 26 18 38 28 42C32 32 26 20 16 16Z"
        fill={goldColor}
        fillOpacity="0.22"
        stroke={goldColor}
        strokeWidth="1.4"
      />
      <path
        d="M16 16C28 16 36 24 36 36C24 36 16 28 16 16Z"
        fill={color}
        fillOpacity="0.2"
        stroke={color}
        strokeWidth="1.5"
      />
      <circle cx="22" cy="22" r="2.5" fill={goldColor} />
    </svg>
  );
};

export const PeacockCorner: React.FC<{
  color: string;
  secondaryColor?: string;
  position: 'tl' | 'tr' | 'bl' | 'br';
  size?: number;
}> = ({ color, secondaryColor = '#6b21a8', position, size = 72 }) => {
  const transforms: Record<typeof position, string> = {
    tl: '',
    tr: 'scale(-1, 1)',
    bl: 'scale(1, -1)',
    br: 'scale(-1, -1)',
  };
  const posClasses: Record<typeof position, string> = {
    tl: 'top-2.5 left-2.5',
    tr: 'top-2.5 right-2.5',
    bl: 'bottom-2.5 left-2.5',
    br: 'bottom-2.5 right-2.5',
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`pointer-events-none absolute ${posClasses[position]}`}
      style={{ transform: transforms[position] }}
    >
      {/* Feather plume eye */}
      <ellipse cx="26" cy="26" rx="14" ry="18" transform="rotate(-45 26 26)" fill={color} fillOpacity="0.16" stroke={color} strokeWidth="1.5" />
      <ellipse cx="24" cy="24" rx="8" ry="11" transform="rotate(-45 24 24)" fill={secondaryColor} fillOpacity="0.28" stroke={secondaryColor} strokeWidth="1.2" />
      <circle cx="22" cy="22" r="4" fill="#d97706" />
      <path d="M36 36 Q55 48 68 18" stroke={color} strokeWidth="1.2" opacity="0.55" />
      <path d="M36 36 Q48 55 18 68" stroke={color} strokeWidth="1.2" opacity="0.55" />
    </svg>
  );
};
