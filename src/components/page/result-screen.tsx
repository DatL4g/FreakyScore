"use client";

import { FreakyType } from "@/data/questions"
import { Emote } from "@/components/emote"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"
import { evaluateScores } from "@/lib/triangle-math"
import { TernaryChart } from "@/components/ternary-chart"
import { FreakyBar } from "@/components/freaky-bar"

interface ResultScreenProps {
  scores: Record<FreakyType, number>;
  onRestart: () => void;
  onHome: () => void;
}

export function ResultScreen({ scores, onRestart, onHome }: ResultScreenProps) {
  const size = 360;
  const padding = 56;
  const evaluation = evaluateScores(scores, size, padding);

  return (
    <div className="w-full max-w-xl mx-auto flex flex-col items-center space-y-8">
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <Emote tag={evaluation.result.emote} className="h-16 w-16" />
        </div>
        <h1 className="text-3xl sm:text-4xl tracking-tight">
          {evaluation.result.title}
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-md mx-auto">
          {evaluation.result.description}
        </p>
      </div>

      <TernaryChart size={size} padding={padding} results={evaluation} />
      <FreakyBar percentages={evaluation.percentages} />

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