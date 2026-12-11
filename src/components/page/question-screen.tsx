"use client";

import { AnswerOption, FreakyType, Question } from "@/data/questions"
import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { TextOption } from "@/components/options/text-option"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ChevronsRight, Home } from "lucide-react"
import { VisualOption } from "@/components/options/visual-option"

interface QuestionScreenProps {
  questions: Question[];
  onComplete: (scores: Record<FreakyType, number>) => void;
  onHome: () => void;
}

export function QuestionScreen({ questions, onComplete, onHome }: QuestionScreenProps) {
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const currentIndex = answers.length;
  const currentQuestion = questions[currentIndex];
  const progress = (currentIndex / questions.length) * 100;

  const usedSkips = answers.filter((answer) => answer === null).length;
  const skipsLeft = 3 - usedSkips;

  if (!currentQuestion) return null;

  const isLastQuestion = currentIndex === questions.length - 1;
  const isVisualGrid = currentQuestion.options.some(
    (opt) => opt.type === 'emote' || opt.type === 'image'
  );

  const advanceQuestion = (choice: number | null) => {
     const updated = [...answers, choice];

     if (updated.length === questions.length) {
       const finalScores = updated.reduce<Record<FreakyType, number>>((acc, chosenIndex, questionIndex) => {
         if (chosenIndex === null) return acc;

         const weights = questions[questionIndex].options[chosenIndex].weights;
         return {
           innocent: acc.innocent + weights.innocent,
           cuck: acc.cuck + weights.cuck,
           gooner: acc.gooner + weights.gooner
         };
       }, { innocent: 0, cuck: 0, gooner: 0 });

       onComplete(finalScores);
     } else {
       setAnswers(updated);
       setSelectedOption(null);
     }
  };

  const handleNext = () => {
    if (selectedOption === null) return;
    advanceQuestion(selectedOption);
  }

  const handleSkip = () => {
    if (skipsLeft <= 0) return;
    advanceQuestion(null);
  }

  const handleBack = () => {
    if (currentIndex === 0) return;

    const previousChoice = answers[currentIndex - 1];
    setAnswers((prev) => prev.slice(0, -1));
    setSelectedOption(previousChoice);
  };

  return (
    <div className="w-full max-w-xl mx-auto flex-1 flex flex-col py-6 px-4">
      <div className="flex items-center gap-3 shrink-0">
        <Button
          variant="outline"
          size="icon"
          onClick={handleBack}
          disabled={currentIndex === 0}
          aria-label="Vorherige Frage"
          className="h-11 w-11 shrink-0">
          <ArrowLeft className="h-5 w-5" />
        </Button>

        <div className="flex-1 space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
          <span>
            Frage {currentIndex + 1} von {questions.length}
          </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={onHome}
          aria-label="Home"
          className="h-11 w-11 shrink-0">
          <Home className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 flex flex-col justify-center space-y-8 py-8">
        <h2 className="text-2xl sm:text-3xl tracking-tight text-center leading-snug">
          {currentQuestion.question}
        </h2>

        <div>
          {isVisualGrid ? (
            <VisualOption
              options={currentQuestion.options}
              selectedIndex={selectedOption}
              onSelect={setSelectedOption} />
          ) : (
            <TextOption
              questionId={currentQuestion.id}
              options={currentQuestion.options}
              selectedIndex={selectedOption}
              onSelect={setSelectedOption} />
          )}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <Button
            variant="secondary"
            onClick={handleSkip}
            disabled={skipsLeft <= 0}
            className="h-11 px-4 shrink-0 gap-1.5">
            <span>Skip ({skipsLeft})</span>
            <ChevronsRight className="h-4 w-4" />
          </Button>

          <Button
            onClick={handleNext}
            disabled={selectedOption === null}
            className="h-11 flex-1">
            {isLastQuestion ? "Auswertung" : "Weiter"}
          </Button>
        </div>
      </div>
    </div>
  )
}