"use client";

import { HomeScreen } from "@/components/page/home-screen"
import { QuestionScreen } from "@/components/page/question-screen"
import { useState } from "react"
import { FreakyType, Question, QUESTIONS } from "@/data/questions"
import { prepareQuestions } from "@/lib/shuffle"

export default function Page() {
  const [screen, setScreen] = useState(0);
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [scores, setScores] = useState<Record<FreakyType, number> | null>(null);

  const handleStart = () => {
    const selected = prepareQuestions(QUESTIONS, 30);
    setActiveQuestions(selected);
    setScores(null);
    setScreen(1);
  }

  const handleComplete = (finalScores: Record<FreakyType, number>) => {
    setScores(finalScores);
    setScreen(2);
  };

  return (
    <main className="min-h-screen flex flex-col p-4 bg-background">
      {screen === 0 && (
        <div className="flex-1 flex items-center justify-center">
          <HomeScreen onStart={handleStart} />
        </div>
      )}

      {screen === 1 && (
        <QuestionScreen questions={activeQuestions} onComplete={handleComplete} onHome={() => setScreen(0)} />
      )}
    </main>
  )
}
