"use client";

import { AnswerOption } from "@/data/questions"
import { Emote } from "@/components/emote"
import { cn } from "@/lib/utils"

interface VisualOptionProps {
  options: AnswerOption[];
  selectedIndex: number | null;
  onSelect: (index: number) => void;
}

export function VisualOption({ options, selectedIndex, onSelect }: VisualOptionProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {options.map((option, idx) => {
        const isSelected = selectedIndex === idx;

        return (
          <button
            key={idx}
            type="button"
            onClick={() => onSelect(idx)}
            className={cn(
              'flex flex-col items-center justify-center gap-2.5 rounded-lg border bg-card p-3 text-center transition-colors hover:bg-accent cursor-pointer',
              isSelected && 'border-primary bg-primary/5 ring-1 ring-primary'
            )}
          >
            {option.type === 'emote' && (
              <>
                <Emote tag={option.emote} className="h-14 w-14" />
                {option.label && (
                  <span className="text-xs sm:text-sm text-muted-foreground">
                    {option.label}
                  </span>
                )}
              </>
            )}

            {option.type === 'image' && (
              <>
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${option.imageSrc}`}
                  alt={option.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-28 sm:h-32 object-cover rounded-md"
                />
                {option.label && (
                  <span className="text-xs sm:text-sm">
                    {option.label}
                  </span>
                )}
              </>
            )}

            {(!option.type || option.type === 'text') && (
              <span className="text-xs sm:text-sm py-4">
                {option.label}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}