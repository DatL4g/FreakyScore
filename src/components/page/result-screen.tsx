"use client";

import { FreakyType } from "@/data/questions"
import { Emote } from "@/components/emote"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"

interface ResultScreenProps {
  scores: Record<FreakyType, number>;
  onRestart: () => void;
  onHome: () => void;
}

export function ResultScreen({ scores, onRestart, onHome }: ResultScreenProps) {
  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center space-y-8">
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <Emote tag="gooning" className="h-16 w-16" />
        </div>
        <h1 className="text-3xl sm:text-4xl tracking-tight">
          Gooner
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
          Selten brav und nie am Zuschauen
        </p>
      </div>

      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
        <Button
          variant="outline"
          size="lg"
          className="w-full sm:w-auto gap-2"
          onClick={onRestart}>
          <RotateCcw className="h-4 w-4" />
          <span>Nochmal</span>
        </Button>

        <Button
          variant="ghost"
          size="lg"
          className="w-full sm:w-auto"
          onClick={onHome}>
          Startseite
        </Button>
      </div>
    </div>
  );
}