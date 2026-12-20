"use client";

import React, { useEffect, useState } from 'react';
import { FeedbackDialog } from '@/components/ui/feedback-widget';
import FlexCarousel, { type FlexCarouselItem } from '@/components/ui/FlexCarousel';
import testimonialsData from '@/data/testimonials.json';

export interface TestimonialItem {
  name: string;
  initials?: string;
  source: string;
  context?: string;
  body: string;
  img?: string;
}

export const testimonials: TestimonialItem[] = testimonialsData;

function getInitials(item: TestimonialItem): string {
  if (item.initials) return item.initials;
  return item.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function renderTestimonialCardDataUrl(item: TestimonialItem): string {
  const width = 920;
  const height = 620;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Card background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  // Subtle inner border
  ctx.strokeStyle = '#e7e5e4';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, width - 4, height - 4);

  const padX = 56;
  const maxW = width - padX * 2;
  const footerY = height - 114;
  const availableBodyBottom = footerY - 40;

  // Quote mark accent
  ctx.fillStyle = '#d6d3d1';
  ctx.font = '700 62px Georgia, serif';
  ctx.fillText('“', padX, 82);

  // Auto-fit quote body font size so short and long reviews both fill the card nicely
  const fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  let bodyFontSize = 36;
  let bodyLineH = 49;
  let bodyLines: string[] = [];

  for (const size of [38, 35, 32, 29]) {
    bodyFontSize = size;
    bodyLineH = Math.round(size * 1.36);
    ctx.font = `400 ${bodyFontSize}px ${fontFamily}`;
    bodyLines = wrapLines(ctx, `${item.body}”`, maxW);
    const ctxHeight = item.context ? 96 : 0;
    if (128 + bodyLines.length * bodyLineH + ctxHeight <= availableBodyBottom) {
      break;
    }
  }

  ctx.fillStyle = '#18181b';
  ctx.font = `400 ${bodyFontSize}px ${fontFamily}`;
  let y = 132;
  for (const line of bodyLines) {
    if (y > availableBodyBottom) break;
    ctx.fillText(line, padX, y);
    y += bodyLineH;
  }

  // Optional context (rendered completely without truncation)
  if (item.context) {
    y += 8;
    ctx.fillStyle = '#71717a';
    ctx.font = `400 24px ${fontFamily}`;
    const ctxLines = wrapLines(ctx, item.context, maxW);
    for (const line of ctxLines) {
      if (y > availableBodyBottom + 16) break;
      ctx.fillText(line, padX, y);
      y += 32;
    }
  }

  // Footer divider
  ctx.strokeStyle = '#f5f5f4';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, footerY - 26);
  ctx.lineTo(width - padX, footerY - 26);
  ctx.stroke();

  // Avatar circle
  const avatarR = 31;
  const avatarCx = padX + avatarR;
  const avatarCy = footerY + 20;
  ctx.fillStyle = '#f5f5f4';
  ctx.beginPath();
  ctx.arc(avatarCx, avatarCy, avatarR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e7e5e4';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#3f3f46';
  ctx.font = `600 22px ${fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(getInitials(item), avatarCx, avatarCy + 1);

  // Author name & source
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const textX = padX + avatarR * 2 + 20;
  ctx.fillStyle = '#18181b';
  ctx.font = `600 27px ${fontFamily}`;
  ctx.fillText(item.name, textX, footerY + 14);

  ctx.fillStyle = '#71717a';
  ctx.font = `500 22px ${fontFamily}`;
  ctx.fillText(item.source, textX, footerY + 46);

  return canvas.toDataURL('image/png');
}

export function Testimonials3D() {
  const [carouselItems, setCarouselItems] = useState<FlexCarouselItem[]>([]);

  useEffect(() => {
    const generated = testimonials.map((item) => ({
      src: renderTestimonialCardDataUrl(item),
      alt: `${item.name} (${item.source}): ${item.body}`,
      title: item.name,
      subtitle: item.source,
    }));
    setCarouselItems(generated);
  }, []);

  return (
    <div className="space-y-5 max-w-6xl mx-auto">
      <div className="border border-stone-200/80 rounded-2xl relative h-[420px] sm:h-[460px] w-full overflow-hidden bg-stone-50/60">
        {carouselItems.length > 0 ? (
          <FlexCarousel
            items={carouselItems}
            preset="liquid"
            intro="rise"
            cardHeight={0.68}
            gap={20}
            radius={20}
            autoplay
            interval={4.5}
            captureWheel
          />
        ) : null}
      </div>

      {/* Interactive Feedback Row */}
      <div className="flex flex-row flex-wrap items-center justify-center gap-3 text-xs text-zinc-500 pt-1">
        <span>Using AI Context Companion? Tell us how it&apos;s going</span>
        <FeedbackDialog />
      </div>
    </div>
  );
}

export default Testimonials3D;
