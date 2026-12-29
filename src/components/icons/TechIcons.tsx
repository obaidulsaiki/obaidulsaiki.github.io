import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export function PyTorchIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M13.2 2.5a.6.6 0 0 0-.9 0l-1.8 1.8a7.8 7.8 0 0 0-2.3 5.5c0 3.2 1.9 6 4.7 7.2l.6-1.5a6.3 6.3 0 0 1-3.8-5.7c0-2 1-3.9 2.5-5.1L12.7 4l.5.7a6.3 6.3 0 0 1 1 3.7c0 1.2-.4 2.4-1 3.4l1.3.8a7.8 7.8 0 0 0 1.3-4.2c0-2.3-.9-4.4-2.6-5.9z"
        fill="#FACC15"
      />
      <circle cx="16.5" cy="5.5" r="1.5" fill="#FACC15" />
    </svg>
  );
}

export function MambaIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <defs>
        <linearGradient id="mambaGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      {/* Sleek Black Mamba Serpent Head & Recurrent State-Space Curve */}
      <path
        d="M20.5 4.5C18.5 3 15 3.5 13 5.5C10.5 8 11.5 11 9 13.5C7.2 15.3 5 15.5 3 15"
        stroke="url(#mambaGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M21 4.5L16.5 8.5C16.5 8.5 19 8.5 20.5 7L21 4.5Z"
        fill="url(#mambaGrad)"
      />
      <circle cx="17.8" cy="5.8" r="0.8" fill="#FFFFFF" />
      {/* State-Space Selective Scan Recurrence Rings */}
      <path
        d="M6 19C9 19 12 17.5 14 15C16 12.5 19 12 21 13"
        stroke="#8B5CF6"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeDasharray="2.5 2"
      />
      <circle cx="8" cy="18.5" r="1.5" fill="#8B5CF6" />
      <circle cx="14" cy="15" r="1.5" fill="#6366F1" />
    </svg>
  );
}

export function HuggingFaceIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="10" fill="#FFD21E" />
      {/* Eyes */}
      <ellipse cx="8.5" cy="9.5" rx="1.5" ry="2" fill="#1F2937" />
      <ellipse cx="15.5" cy="9.5" rx="1.5" ry="2" fill="#1F2937" />
      {/* Smile */}
      <path
        d="M8 13.5C9 15.5 11 16.5 12 16.5C13 16.5 15 15.5 16 13.5"
        stroke="#1F2937"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Hugging hands */}
      <path
        d="M3 13C3.5 11.5 5 12 5.5 13C6 14 5 15.5 4 15.5C3 15.5 2.5 14.5 3 13Z"
        fill="#FF9D00"
      />
      <path
        d="M21 13C20.5 11.5 19 12 18.5 13C18 14 19 15.5 20 15.5C21 15.5 21.5 14.5 21 13Z"
        fill="#FF9D00"
      />
    </svg>
  );
}

export function BanglaBERTIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="6" fill="#10B981" fillOpacity="0.15" />
      <circle cx="12" cy="12" r="8" fill="#10B981" />
      <circle cx="10" cy="11" r="3.5" fill="#EF4444" />
      {/* Bengali 'Ka' / 'A' stylized letter stroke */}
      <path
        d="M8.5 15L11 8.5L14 15M9.5 13H13"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OpenCVIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {/* Top Red Ring */}
      <circle cx="12" cy="7.5" r="3.5" stroke="#EA0437" strokeWidth="2" />
      <path d="M12 4V7" stroke="#EA0437" strokeWidth="2" strokeLinecap="round" />
      {/* Bottom Left Green Ring */}
      <circle cx="7.5" cy="15.5" r="3.5" stroke="#00BF00" strokeWidth="2" />
      {/* Bottom Right Blue Ring */}
      <circle cx="16.5" cy="15.5" r="3.5" stroke="#006699" strokeWidth="2" />
    </svg>
  );
}

export function PythonIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {/* Blue Top Snake */}
      <path
        d="M11.9 2C8.5 2 6.5 3.5 6.5 5.5V7H12v.8H5c-2 0-3.5 1.5-3.5 4.2 0 2.5 1.4 4 3.5 4H6.5V14c0-2 1.6-3.8 3.8-3.8h5.2c1.7 0 3-1.3 3-3V5.5C18.5 3.5 15.3 2 11.9 2zM9.5 4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
        fill="#3776AB"
      />
      {/* Yellow Bottom Snake */}
      <path
        d="M12.1 22c3.4 0 5.4-1.5 5.4-3.5V17H12v-.8h7c2 0 3.5-1.5 3.5-4.2 0-2.5-1.4-4-3.5-4h-1.5V10c0 2-1.6 3.8-3.8 3.8H8.5c-1.7 0-3 1.3-3 3v1.7c0 2 3.2 3.5 6.6 3.5zM14.5 20a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
        fill="#FFD43B"
      />
    </svg>
  );
}

export function CppIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 2L21 7.2V16.8L12 22L3 16.8V7.2L12 2Z"
        fill="#00599C"
      />
      {/* White 'C++' inside */}
      <path
        d="M10.5 9.5C9.8 8.8 8.7 8.5 7.6 8.8C6.3 9.2 5.3 10.5 5.3 12C5.3 13.5 6.3 14.8 7.6 15.2C8.7 15.5 9.8 15.2 10.5 14.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M13.5 12H16.5M15 10.5V13.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M17.5 12H20.5M19 10.5V13.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function JavaIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {/* Steam lines in light cyan/blue */}
      <path
        d="M10.5 3C9 5 12 6.5 10 9"
        stroke="#38BDF8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M13.5 2C12 4.5 15 6 13 8.5"
        stroke="#38BDF8"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Coffee Cup Base in Bluish tone */}
      <path
        d="M5 12C5 16 8 18 12 18C16 18 18 16 18 12H5Z"
        fill="#007396"
      />
      <path
        d="M18 13C19.5 13 20.5 14 20.5 15C20.5 16.5 19 17 17.5 17"
        stroke="#007396"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M4 20C7 21 17 21 20 20" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SpringBootIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M19.5 4.5C14.5 4.5 4 8 4 19.5C15.5 19.5 19.5 9 19.5 4.5Z"
        fill="#6DB33F"
      />
      <path
        d="M4 19.5C8 15 14 11 19.5 4.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="15.5" cy="8.5" r="1.5" fill="#FFFFFF" />
    </svg>
  );
}

export function ReactIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="9" ry="3.5" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.5"
        stroke="#61DAFB"
        strokeWidth="1.4"
        transform="rotate(60 12 12)"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.5"
        stroke="#61DAFB"
        strokeWidth="1.4"
        transform="rotate(120 12 12)"
      />
    </svg>
  );
}

export function NextJsIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="10" fill="#000000" />
      <path
        d="M8.5 7.5V16.5M15.5 7.5V13M8.5 7.5L16.2 17.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TypeScriptIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M5 8.5H12M8.5 8.5V17M14 15.5C14.5 16.5 15.5 17 17 17C18.5 17 19.5 16 19.5 14.8C19.5 12.8 14.5 13.5 14.5 10.5C14.5 9.2 15.8 8.5 17 8.5C18.2 8.5 19.2 9 19.7 10"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function JavaScriptIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path
        d="M7.5 13.5V16.5C7.5 17.5 8.5 18 9.5 18C10.5 18 11.5 17.5 11.5 16M14.5 16.5C15 17.5 16 18 17.5 18C19 18 20 17 20 15.8C20 13.8 15 14.5 15 11.5C15 10.2 16.2 9.5 17.5 9.5C18.7 9.5 19.7 10 20.2 11"
        stroke="#000000"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PostgresIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3C7.5 3 4 6.5 4 11C4 16 8 20.5 12 21C16 20.5 20 16 20 11C20 6.5 16.5 3 12 3Z"
        fill="#8B5CF6"
      />
      <circle cx="9.5" cy="10" r="1.5" fill="#FFFFFF" />
      <path
        d="M12 9C14 9 16.5 10 16.5 13C16.5 15.5 14.5 17 12 17"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DockerIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {/* Whale body */}
      <path
        d="M2 13C2 17.5 6 19.5 10.5 19.5C15 19.5 19.5 17 20.5 13C21 11.5 22 12.5 22.5 12C20.5 10.5 18 11.5 16.5 11.5C16.5 9 14.5 8 13 8H6C4 8 2 10.5 2 13Z"
        fill="#2496ED"
      />
      {/* Containers */}
      <rect x="5" y="5.5" width="2" height="2" fill="#2496ED" rx="0.3" />
      <rect x="8" y="5.5" width="2" height="2" fill="#2496ED" rx="0.3" />
      <rect x="11" y="5.5" width="2" height="2" fill="#2496ED" rx="0.3" />
      <rect x="8" y="3" width="2" height="2" fill="#2496ED" rx="0.3" />
      <circle cx="6" cy="15" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

export function GitIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M21.5 10.5L13.5 2.5C12.8 1.8 11.7 1.8 11 2.5L2.5 11C1.8 11.7 1.8 12.8 2.5 13.5L10.5 21.5C11.2 22.2 12.3 22.2 13 21.5L21.5 13C22.2 12.3 22.2 11.2 21.5 10.5Z"
        fill="#F05032"
      />
      <circle cx="8" cy="12" r="1.8" fill="#FFFFFF" />
      <circle cx="16" cy="8" r="1.8" fill="#FFFFFF" />
      <circle cx="16" cy="16" r="1.8" fill="#FFFFFF" />
      <path d="M8 12L16 8M8 12L16 16" stroke="#FFFFFF" strokeWidth="1.8" />
    </svg>
  );
}

export function TailwindIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M6 9C7.5 6 9.5 5 12 6C15 7.2 15.5 9 17 9.5C18.5 10 20 9 21.5 7C20 10 18 11 15.5 10C12.5 8.8 12 7 10.5 6.5C9 6 7.5 7 6 9Z"
        fill="#06B6D4"
      />
      <path
        d="M2.5 15C4 12 6 11 8.5 12C11.5 13.2 12 15 13.5 15.5C15 16 16.5 15 18 13C16.5 16 14.5 17 12 16C9 14.8 8.5 13 7 12.5C5.5 12 4 13 2.5 15Z"
        fill="#06B6D4"
      />
    </svg>
  );
}

export function TensorFlowIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2L3 7.5V11L12 5.5L21 11V7.5L12 2Z" fill="#FF6F00" />
      <path d="M12 6V22L7.5 19.5V9.5L12 6Z" fill="#FFA000" />
      <path d="M12 6V22L16.5 19.5V9.5L12 6Z" fill="#FF8F00" />
    </svg>
  );
}

export function ScikitLearnIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="8" cy="12" r="5" fill="#F7931E" />
      <circle cx="16" cy="12" r="5" fill="#3499CD" />
      <path d="M12 7C13.5 8.5 13.5 15.5 12 17C10.5 15.5 10.5 8.5 12 7Z" fill="#2E3192" />
    </svg>
  );
}

export function LinuxIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#1E293B" />
      <path
        d="M6 7L11 12L6 17M12 17H18"
        stroke="#FCD34D"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SciPyIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {/* Bio-Signal DSP Waveform */}
      <rect width="24" height="24" rx="5" fill="#E11D48" fillOpacity="0.12" />
      <path
        d="M3 13H6L8 7L11 17L13 11L15 14L17 13H21"
        stroke="#E11D48"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function GradCAMIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#8B5CF6" fillOpacity="0.12" />
      {/* Saliency Heatmap Concentric Circles */}
      <circle cx="12" cy="12" r="8" stroke="#8B5CF6" strokeWidth="1.5" strokeDasharray="3 2" />
      <circle cx="12" cy="12" r="5" fill="#A855F7" fillOpacity="0.3" stroke="#A855F7" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.5" fill="#EC4899" />
    </svg>
  );
}

export function LangChainIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#0D9488" fillOpacity="0.12" />
      <circle cx="8" cy="8" r="2.5" fill="#0D9488" />
      <circle cx="16" cy="16" r="2.5" fill="#0D9488" />
      <path
        d="M9.8 9.8L14.2 14.2"
        stroke="#0D9488"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="8" r="2" stroke="#0D9488" strokeWidth="1.5" />
      <circle cx="8" cy="16" r="2" stroke="#0D9488" strokeWidth="1.5" />
    </svg>
  );
}

export function NumPyPandasIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {/* NumPy Blue Isometric Cube + Pandas Color Bars */}
      <path d="M12 2L4 6.5V15.5L12 20L20 15.5V6.5L12 2Z" fill="#4DABCF" fillOpacity="0.2" stroke="#013243" strokeWidth="1.2" />
      <path d="M12 2V20M4 6.5L20 15.5M20 6.5L4 15.5" stroke="#013243" strokeWidth="0.8" strokeOpacity="0.4" />
      {/* Pandas Bars */}
      <rect x="8" y="9" width="1.8" height="6" rx="0.5" fill="#130754" />
      <rect x="11.1" y="7.5" width="1.8" height="7.5" rx="0.5" fill="#FF4336" />
      <rect x="14.2" y="10.5" width="1.8" height="4.5" rx="0.5" fill="#E70488" />
    </svg>
  );
}

export function MySQLIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      {/* MySQL Dolphin Blue Emblem */}
      <path
        d="M3 13.5C3.5 10 6 7 10 6.5C12 6.2 14 6.8 15.5 8C17 9.2 18.5 9.5 20.5 8.5C19.5 11 17.5 12.5 15 13C13 13.4 11 14.5 10 16.5C9 18.5 7.5 19.5 5 19C5.8 17.5 5.5 15.5 3 13.5Z"
        fill="#00758F"
      />
      <circle cx="8" cy="10" r="1" fill="#FFFFFF" />
      <path d="M17 14C19 14.5 21 16 22 17.5C20.5 17.5 19 17 18 16" stroke="#F29111" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CLangIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 2.5L20.5 7.5V17L12 22L3.5 17V7.5L12 2.5Z"
        fill="#659AD2"
      />
      <path
        d="M14 9C13.2 8.3 12.2 8 11.2 8C9.2 8 7.5 9.7 7.5 12C7.5 14.3 9.2 16 11.2 16C12.2 16 13.2 15.7 14 15"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TorchvisionIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="4" stroke="#06B6D4" strokeWidth="2" strokeDasharray="3 2" />
      <circle cx="12" cy="12" r="4" fill="#06B6D4" fillOpacity="0.25" stroke="#06B6D4" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.5" fill="#06B6D4" />
    </svg>
  );
}

export function KerasIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#D00000" />
      <path
        d="M7 6V18M7 12L15 6M9.5 10.5L16.5 18"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function OllamaIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#14B8A6" fillOpacity="0.15" />
      <path
        d="M9 5V10C9 11.5 10 12.5 11.5 13V18H15V11L16 8L15 5H13V7H11V5H9Z"
        fill="#14B8A6"
      />
      <circle cx="13" cy="8" r="0.8" fill="#FFFFFF" />
    </svg>
  );
}

export function NumPyIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2L4 6.5V15.5L12 20L20 15.5V6.5L12 2Z" fill="#4DABCF" fillOpacity="0.25" stroke="#013243" strokeWidth="1.5" />
      <path d="M12 2V20M4 6.5L20 15.5M20 6.5L4 15.5" stroke="#013243" strokeWidth="1" strokeOpacity="0.6" />
    </svg>
  );
}

export function PandasIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <rect width="24" height="24" rx="5" fill="#130754" fillOpacity="0.1" />
      <rect x="5.5" y="8" width="2.5" height="10" rx="0.8" fill="#130754" />
      <rect x="9.5" y="5" width="2.5" height="13" rx="0.8" fill="#FF4336" />
      <rect x="13.5" y="10" width="2.5" height="8" rx="0.8" fill="#E70488" />
      <rect x="17.5" y="7" width="2.5" height="11" rx="0.8" fill="#00A3E0" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12C2 16.42 4.87 20.17 8.84 21.5C9.34 21.58 9.5 21.27 9.5 21V19.31C6.73 19.91 6.14 17.97 6.14 17.97C5.68 16.81 5.03 16.5 5.03 16.5C4.12 15.88 5.1 15.9 5.1 15.9C6.1 15.97 6.63 16.93 6.63 16.93C7.5 18.45 8.97 18 9.54 17.76C9.63 17.11 9.89 16.67 10.17 16.42C7.95 16.17 5.62 15.31 5.62 11.5C5.62 10.41 6.01 9.52 6.65 8.82C6.55 8.57 6.21 7.55 6.75 6.19C6.75 6.19 7.59 5.92 9.5 7.21C10.3 6.99 11.15 6.88 12 6.88C12.85 6.88 13.7 6.99 14.5 7.21C16.41 5.92 17.25 6.19 17.25 6.19C17.79 7.55 17.45 8.57 17.35 8.82C17.99 9.52 18.38 10.41 18.38 11.5C18.38 15.32 16.04 16.16 13.81 16.41C14.17 16.72 14.5 17.33 14.5 18.26V21C14.5 21.28 14.66 21.59 15.17 21.5C19.14 20.16 22 16.42 22 12C22 6.477 17.523 2 12 2Z"
        fill="#24292F"
      />
    </svg>
  );
}

export function SSMIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <defs>
        <linearGradient id="ssmGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="5" fill="#6366F1" fillOpacity="0.12" />
      <path
        d="M4 16C7 16 8 8 12 8C16 8 17 16 20 16"
        stroke="url(#ssmGrad)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="7" cy="13" r="1.5" fill="#6366F1" />
      <circle cx="12" cy="8" r="1.5" fill="#8B5CF6" />
      <circle cx="17" cy="13" r="1.5" fill="#6366F1" />
    </svg>
  );
}

// The shapes below come from Simple Icons (public domain, CC0).

export function FastAPIIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#009688" className={className}>
      <path d="M12 .0387C5.3729.0384.0003 5.3931 0 11.9988c-.001 6.6066 5.372 11.9628 12 11.9625 6.628.0003 12.001-5.3559 12-11.9625-.0003-6.6057-5.3729-11.9604-12-11.96m-.829 5.4153h7.55l-7.5805 5.3284h5.1828L5.279 18.5436q2.9466-6.5444 5.892-13.0896" />
    </svg>
  );
}

export function SQLiteIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#0F80CC" className={className}>
      <path d="M21.678.521c-1.032-.92-2.28-.55-3.513.544a8.71 8.71 0 0 0-.547.535c-2.109 2.237-4.066 6.38-4.674 9.544.237.48.422 1.093.544 1.561a13.044 13.044 0 0 1 .164.703s-.019-.071-.096-.296l-.05-.146a1.689 1.689 0 0 0-.033-.08c-.138-.32-.518-.995-.686-1.289-.143.423-.27.818-.376 1.176.484.884.778 2.4.778 2.4s-.025-.099-.147-.442c-.107-.303-.644-1.244-.772-1.464-.217.804-.304 1.346-.226 1.478.152.256.296.698.422 1.186.286 1.1.485 2.44.485 2.44l.017.224a22.41 22.41 0 0 0 .056 2.748c.095 1.146.273 2.13.5 2.657l.155-.084c-.334-1.038-.47-2.399-.41-3.967.09-2.398.642-5.29 1.661-8.304 1.723-4.55 4.113-8.201 6.3-9.945-1.993 1.8-4.692 7.63-5.5 9.788-.904 2.416-1.545 4.684-1.931 6.857.666-2.037 2.821-2.912 2.821-2.912s1.057-1.304 2.292-3.166c-.74.169-1.955.458-2.362.629-.6.251-.762.337-.762.337s1.945-1.184 3.613-1.72C21.695 7.9 24.195 2.767 21.678.521m-18.573.543A1.842 1.842 0 0 0 1.27 2.9v16.608a1.84 1.84 0 0 0 1.835 1.834h9.418a22.953 22.953 0 0 1-.052-2.707c-.006-.062-.011-.141-.016-.2a27.01 27.01 0 0 0-.473-2.378c-.121-.47-.275-.898-.369-1.057-.116-.197-.098-.31-.097-.432 0-.12.015-.245.037-.386a9.98 9.98 0 0 1 .234-1.045l.217-.028c-.017-.035-.014-.065-.031-.097l-.041-.381a32.8 32.8 0 0 1 .382-1.194l.2-.019c-.008-.016-.01-.038-.018-.053l-.043-.316c.63-3.28 2.587-7.443 4.8-9.791.066-.069.133-.128.198-.194Z" />
    </svg>
  );
}

export function QwenIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#615CED" className={className}>
      <path d="M19.92 2.826h-5.906c0-.251-.065-.503-.195-.727l-.791-1.37A1.454 1.454 0 0 0 11.768 0h-1.58a1.454 1.454 0 0 0-1.26.727L6.506 4.92a1.454 1.454 0 0 0 0 1.455l.791 1.37a1.454 1.454 0 0 0 1.26.727h11.361a1.454 1.454 0 0 0 1.26-.727l.791-1.37a1.454 1.454 0 0 0 0-1.455l-.791-1.37a1.454 1.454 0 0 0-1.26-.727ZM.398 9.906l2.952 5.115a1.454 1.454 0 0 0-.533.533l-.791 1.37a1.454 1.454 0 0 0 0 1.455l.791 1.37a1.454 1.454 0 0 0 1.26.727h4.84a1.454 1.454 0 0 0 1.26-.727l.791-1.37a1.454 1.454 0 0 0 0-1.455L5.287 7.085a1.454 1.454 0 0 0-1.26-.727h-1.58a1.454 1.454 0 0 0-1.26.727l-.791 1.37a1.454 1.454 0 0 0 0 1.455Zm15.894 13.368 2.952-5.115c.218.126.467.195.727.195h1.58a1.454 1.454 0 0 0 1.26-.727l.791-1.37a1.454 1.454 0 0 0 0-1.455L21.18 10.61a1.454 1.454 0 0 0-1.26-.727h-1.58a1.454 1.454 0 0 0-1.26.727l-5.681 9.839a1.454 1.454 0 0 0 0 1.455l.791 1.37a1.454 1.454 0 0 0 1.26.726h1.58a1.454 1.454 0 0 0 1.26-.726Z" />
    </svg>
  );
}

export function AngularIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#DD0031" className={className}>
      <path d="M16.712 17.711H7.288l-1.204 2.916L12 24l5.916-3.373-1.204-2.916ZM14.692 0l7.832 16.855.814-12.856L14.692 0ZM9.308 0 .662 3.999l.814 12.856L9.308 0Zm-.405 13.93h6.198L12 6.396 8.903 13.93Z" />
    </svg>
  );
}

export function ElectronIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#47848F" className={className}>
      <path d="M12.0111 0c-.85 0-1.5392.6891-1.5392 1.5392 0 .8501.6891 1.5393 1.5392 1.5393.595 0 1.11-.338 1.3662-.832 2.2208 1.2675 3.847 5.4728 3.847 10.3623 0 2.0715-.2891 4.056-.825 5.7685a.3215.3215 0 0 0 .2107.403.322.322 0 0 0 .4033-.2111c.5558-1.7763.8542-3.8251.8542-5.9604 0-5.1927-1.7717-9.686-4.3206-11.0027.001-.0223.0035-.0443.0035-.0669 0-.85-.6891-1.5392-1.5393-1.5392zm0 .6432a.896.896 0 1 1 0 1.792.896.896 0 1 1 0-1.792zm-5.486 4.3052c-2.067.0074-3.6473.6646-4.3885 1.9485-.7375 1.2774-.5267 2.971.5113 4.7813a.3217.3217 0 0 0 .558-.32C2.271 9.7274 2.089 8.266 2.6938 7.2185c.821-1.422 3.033-1.9552 5.9321-1.4271a.3216.3216 0 0 0 .1153-.6329c-.784-.1428-1.5271-.2125-2.216-.21zm11.0522.0176a.3216.3216 0 0 0-.0084.6432c1.8337.0239 3.1556.5956 3.7502 1.6256.8192 1.419.1798 3.5947-1.7182 5.837a.322.322 0 0 0 .0377.4535.3215.3215 0 0 0 .4532-.0377c2.0535-2.426 2.7708-4.8661 1.7845-6.5744-.7257-1.257-2.26-1.9207-4.299-1.9472zm-2.6984.2924a.3225.3225 0 0 0-.0647.0072c-1.8568.3979-3.8333 1.1755-5.7314 2.2714-4.5699 2.6384-7.5924 6.4948-7.3601 9.3717-.4726.2628-.7928.7664-.7928 1.3455 0 .85.6892 1.5392 1.5393 1.5392.85 0 1.5392-.6891 1.5392-1.5392 0-.8501-.6891-1.5393-1.5392-1.5393-.038 0-.0754.003-.1128.0057-.1002-2.5597 2.7434-6.1412 7.048-8.6265 1.8413-1.063 3.7551-1.8163 5.5445-2.1997a.3217.3217 0 0 0-.07-.636zm-2.8787 6.2364a1.1192 1.1192 0 0 0-.2243.0255c-.6012.1301-.983.7225-.8533 1.3238.1302.6012.7226.9832 1.3238.8533.6012-.1302.9832-.7226.8533-1.3238-.1139-.526-.5816-.8844-1.0995-.8788zM4.532 13.341a.321.321 0 0 0-.2318.0835.3214.3214 0 0 0-.0214.4542c1.2682 1.3936 2.9157 2.701 4.7946 3.7857 4.4146 2.5489 9.1056 3.2849 11.5608 1.8392a1.53 1.53 0 0 0 .8966.2899c.8501 0 1.5392-.6891 1.5392-1.5392 0-.8501-.689-1.5393-1.5392-1.5393-.85 0-1.5392.6892-1.5392 1.5393 0 .276.0737.5344.201.7584-2.2448 1.214-6.631.5002-10.7976-1.9054-1.8228-1.0524-3.418-2.3181-4.6404-3.6614a.3206.3206 0 0 0-.2226-.1049zm-2.0628 4.0172a.896.896 0 1 1 0 1.792.896.896 0 1 1 0-1.792zm19.0616 0a.896.896 0 1 1 0 1.792.891.891 0 0 1-.5864-.2194c-.0025-.004-.0039-.0083-.0066-.0123a.3195.3195 0 0 0-.0957-.0914.896.896 0 0 1 .6887-1.4689zm-14.0045 1.368a.3215.3215 0 0 0-.3207.4296C8.2793 22.154 10.036 24 12.0111 24c1.4406 0 2.7735-.9822 3.8128-2.711a.3215.3215 0 0 0-.11-.4413.3219.3219 0 0 0-.4415.11c-.934 1.5537-2.0812 2.399-3.2613 2.399-1.6407 0-3.2075-1.6465-4.2-4.4179a.3216.3216 0 0 0-.2848-.2126z" />
    </svg>
  );
}

export function NodeJsIcon({ className = 'w-6 h-6', size = 24 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="#5FA04E" className={className}>
      <path d="M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" />
    </svg>
  );
}
