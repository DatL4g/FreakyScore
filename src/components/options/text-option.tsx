"use client";

import { AnswerOption } from "@/data/questions"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

interface TextOptionProps {
  questionId: string;
  options: AnswerOption[];
  selectedIndex: number | null;
  onSelect: (index: number) => void;
}

export function TextOption({ questionId, options, selectedIndex, onSelect }: TextOptionProps) {
  return (
    <RadioGroup
      value={selectedIndex !== null ? String(selectedIndex) : ''}
      onValueChange={(val) => onSelect(Number(val))}
      className="flex flex-col gap-3">
      {options.map((option, index) => {
        if (option.type !== "text") return null;
        const itemId = `${questionId}-opt-${index}`;

        return (
          <Label
            key={index}
            htmlFor={itemId}
            className={cn(
              'flex items-center gap-3 rounded-lg border bg-background p-4 transition-colors hover:bg-accent',
              'has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary/5'
            )}>
            <RadioGroupItem value={String(index)} id={itemId} />
            <span className="text-sm sm:text-base leading-snug">
              {option.label}
            </span>
          </Label>
        );
      })}
    </RadioGroup>
  )
}