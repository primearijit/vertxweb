import React from 'react';

export const VERTX_MAIN_LOGO_URL = '/assets/aistudio/ic_launcher_foreground_335bc3a3.png';

interface LogoMarkProps {
  className?: string;
  glow?: boolean;
}

export function VertXLogoMark({ className = 'w-8 h-8', glow = false }: LogoMarkProps) {
  return (
    <span
      className={`inline-flex items-center justify-center overflow-hidden rounded-[22%] shrink-0 ${className}`}
      style={
        glow
          ? { filter: 'drop-shadow(0 18px 40px rgba(9, 8, 16, 0.55))' }
          : undefined
      }
    >
      <img
        src={VERTX_MAIN_LOGO_URL}
        alt="VertX logo"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain scale-[1.42] select-none pointer-events-none"
      />
    </span>
  );
}

export interface BrandAssetItem {
  id: string;
  name: string;
  usage: string;
  dimensions: string;
  filename: string;
  formatLabel: 'PNG' | 'JPG' | 'SVG';
  imageUrl?: string;
  svgCode?: string;
  previewBg: string;
}

export const BRAND_ASSETS: BrandAssetItem[] = [
  {
    id: 'vertx-primary-glass',
    name: 'Official VertX Black Logo',
    usage: 'Main app launcher & website mark',
    dimensions: 'High-Res PNG',
    filename: 'vertx-official-logo.png',
    formatLabel: 'PNG',
    imageUrl: VERTX_MAIN_LOGO_URL,
    previewBg: 'bg-[#22D3EE]/15',
  },
  {
    id: 'vertx-white-glass',
    name: 'VertX White Glass Logo',
    usage: 'Light theme & glossy prism edition',
    dimensions: 'High-Res JPG',
    filename: 'vertx-white-glass-logo.jpg',
    formatLabel: 'JPG',
    imageUrl: '/src/assets/images/vertx_white_glass_icon_1797161293912.jpg',
    previewBg: 'bg-[#08090F]',
  },
  {
    id: 'vertx-cyan-squircle',
    name: 'Adaptive Cyan Squircle',
    usage: 'Android 14+ & Play Store badge',
    dimensions: '512 × 512 SVG',
    filename: 'vertx-adaptive-cyan.svg',
    formatLabel: 'SVG',
    previewBg: 'bg-zinc-900',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none"><rect width="128" height="128" rx="30" fill="#22D3EE"/><path d="M26 38C40 42 54 56 64 76C74 56 88 42 102 38C88 58 75 80 64 100C53 80 40 58 26 38Z" fill="#090810"/></svg>`,
  },
  {
    id: 'vertx-monochrome-glyph',
    name: 'Monochrome V Status Glyph',
    usage: 'Notification tray & system bar',
    dimensions: '256 × 256 SVG',
    filename: 'vertx-monochrome-glyph.svg',
    formatLabel: 'SVG',
    previewBg: 'bg-zinc-900',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none"><path d="M22 34C38 40 53 55 64 76C75 55 90 40 106 34C91 56 76 80 64 102C52 80 37 56 22 34Z" stroke="#FFFFFF" stroke-width="6" stroke-linejoin="round" fill="none"/></svg>`,
  },
];

export function downloadBrandAsset(asset: BrandAssetItem): void {
  if (asset.imageUrl) {
    const a = document.createElement('a');
    a.href = asset.imageUrl;
    a.download = asset.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return;
  }

  if (asset.svgCode) {
    const blob = new Blob([asset.svgCode], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = asset.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}
