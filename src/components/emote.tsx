"use client";

import { EMOTES, EmoteTag } from "@/data/emotes"
import { cn } from "@/lib/utils"
import { useDeviceInfo } from "@/hooks/browser"

interface EmoteProps {
  tag?: EmoteTag;
  id?: string;
  size?: '1x' | '2x' | '3x' | '4x';
  alt?: string;
  eager?: boolean;
  className?: string;
}

export function Emote({ tag, id, size = '4x', alt, eager = false, className}: EmoteProps) {
  const { isWebkit } = useDeviceInfo();
  const emoteId = tag ? EMOTES[tag] : id;
  if (!emoteId) return null;

  const baseUrl = `https://cdn.7tv.app/emote/${emoteId}/${size}`;

  return (
    <picture>
      {!isWebkit && <source srcSet={`${baseUrl}.avif`} type="image/avif" />}
      <source srcSet={`${baseUrl}.webp`} type="image/webp" />
      <source srcSet={`${baseUrl}.gif`} type="image/gif" />
      <source srcSet={`${baseUrl}.png`} type="image/png" />
      <source srcSet={`${baseUrl}.jpg`} type="image/jpg" />

      <img
        src={`${baseUrl}.webp`}
        alt={alt ?? tag ?? '7TV Emote'}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={cn('inline-block object-contain select-none', className)}
        />
    </picture>
  );
}