import { EmoteTag } from "@/data/emotes"

export type FreakyType = 'innocent' | 'cuck' | 'gooner';

interface BaseOption {
  weights: Record<FreakyType, number>;
}

export type AnswerOption =
  | (BaseOption & { type: 'text'; label: string; })
  | (BaseOption & { type: 'emote'; emote: EmoteTag; label?: string; })
  | (BaseOption & { type: 'image'; imageSrc: string; alt: string; label?: string; });

export interface Question {
  id: string;
  question: string;
  options: AnswerOption[];
}

export const QUESTIONS: Question[] = [
  {
    id: "smoking",
    question: "Woran nuckelst du?",
    options: [
      {
        type: "text",
        label: "Nichts (Nichtraucher)",
        weights: { innocent: 3, cuck: 0, gooner: 0 },
      },
      {
        type: "text",
        label: "Zigaretten",
        weights: { innocent: 0, cuck: 0, gooner: 3 },
      },
      {
        type: "text",
        label: "Vape",
        weights: { innocent: 0, cuck: 3, gooner: 0 },
      }
    ]
  },
  {
    id: "breakfast",
    question: "Was hattest du zum Frühstück heute?",
    options: [
      {
        type: "text",
        label: "Porridge",
        weights: { innocent: 3, cuck: 0, gooner: 0 },
      },
      {
        type: "text",
        label: "Kaffe und Kippe",
        weights: { innocent: 0, cuck: 0, gooner: 3 },
      },
      {
        type: "text",
        label: "Brötchen mit Aufstrich",
        weights: { innocent: 0, cuck: 3, gooner: 0 },
      }
    ]
  }
]