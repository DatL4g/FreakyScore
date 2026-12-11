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
        weights: { innocent: 0, cuck: 1, gooner: 2 },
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
        weights: { innocent: 1, cuck: 2, gooner: 0 },
      }
    ]
  },
  {
    id: "friends-circle",
    question: "Wer bist du im Freundeskreis?",
    options: [
      {
        type: "text",
        label: "Third Wheel",
        weights: { innocent: 0, cuck: 3, gooner: 0 },
      },
      {
        type: "text",
        label: "Beziehungsratgeber",
        weights: { innocent: 3, cuck: 0, gooner: 0 },
      },
      {
        type: "text",
        label: "Single auf ständiger Suche",
        weights: { innocent: 0, cuck: 0, gooner: 3 },
      }
    ]
  },
  {
    id: "sleep-schedule",
    question: "Wann gehst du normalerweise schlafen?",
    options: [
      {
        type: "text",
        label: "Vor 23 Uhr",
        weights: { innocent: 3, cuck: 0, gooner: 0 },
      },
      {
        type: "text",
        label: "Irgendwann zwischen 0 und 2 Uhr",
        weights: { innocent: 1, cuck: 2, gooner: 1 },
      },
      {
        type: "text",
        label: "Wenn die Vögel anfangen zu zwitschern",
        weights: { innocent: 0, cuck: 0, gooner: 3 },
      }
    ]
  },
  {
    id: "weekend",
    question: "Wie sieht dein perfekter Samstagabend aus?",
    options: [
      {
        type: "text",
        label: "Gemütlich zuhause mit Film und Snacks",
        weights: { innocent: 3, cuck: 1, gooner: 0 },
      },
      {
        type: "text",
        label: "Mit Freunden irgendwo unterwegs",
        weights: { innocent: 1, cuck: 2, gooner: 0 },
      },
      {
        type: "text",
        label: "Mal schauen wo ich am Ende lande",
        weights: { innocent: 0, cuck: 1, gooner: 2 },
      }
    ]
  },
  {
    id: "shower-time",
    question: "Wann duschst du normalerweise?",
    options: [
      {
        type: "text",
        label: "Morgens um frisch in den Tag zu starten",
        weights: { innocent: 3, cuck: 0, gooner: 0 },
      },
      {
        type: "text",
        label: "Abends bevor ich ins Bett gehe",
        weights: { innocent: 1, cuck: 2, gooner: 0 },
      },
      {
        type: "text",
        label: "Wenn es irgendwann nötig wird",
        weights: { innocent: 0, cuck: 1, gooner: 3 },
      }
    ]
  },
  {
    id: "alarm-clock",
    question: "Wie viele Wecker brauchst du morgens?",
    options: [
      {
        type: "text",
        label: "Einen. Ich stehe direkt auf",
        weights: { innocent: 3, cuck: 0, gooner: 0 },
      },
      {
        type: "text",
        label: "Zwei bis drei zur Sicherheit",
        weights: { innocent: 1, cuck: 3, gooner: 0 },
      },
      {
        type: "text",
        label: "Ich überhöre alles",
        weights: { innocent: 0, cuck: 1, gooner: 3 },
      }
    ]
  },
  {
    id: "phone-usage",
    question: "Was machst du als Erstes nach dem Aufwachen?",
    options: [
      {
        type: "text",
        label: "Direkt Aufstehen und frisch machen",
        weights: { innocent: 3, cuck: 0, gooner: 0 },
      },
      {
        type: "text",
        label: "Nachrichten und Social Media checken",
        weights: { innocent: 1, cuck: 3, gooner: 0 },
      },
      {
        type: "text",
        label: "1h Minuten sinnlos scrollen",
        weights: { innocent: 0, cuck: 1, gooner: 3 },
      }
    ]
  },
  {
    id: "attraction-react",
    question: "Wie reagierst du wenn dich jemand attraktiv findet?",
    options: [
      {
        type: "emote",
        label: "Schüch",
        emote: "shy",
        weights: { innocent: 3, cuck: 1, gooner: 0 },
      },
      {
        type: "emote",
        label: "What?",
        emote: "hmmm",
        weights: { innocent: 1, cuck: 3, gooner: 1 },
      },
      {
        type: "emote",
        label: "Passiert öfter",
        emote: "sorrybro",
        weights: { innocent: 0, cuck: 0, gooner: 3 },
      }
    ]
  },
  {
    id: "browser-history",
    question: "Wie sieht dein Suchverlauf aus?",
    options: [
      {
        type: "emote",
        label: "Uni & Wikipedia",
        emote: "apuThink",
        weights: { innocent: 3, cuck: 1, gooner: 0 },
      },
      {
        type: "emote",
        label: "Memes & Streaming",
        emote: "brainrot",
        weights: { innocent: 1, cuck: 2, gooner: 1 },
      },
      {
        type: "emote",
        label: "Privatsache",
        emote: "gulp",
        weights: { innocent: 0, cuck: 1, gooner: 3 },
      }
    ]
  },
  {
    id: "flirting",
    question: "Wie sieht dein Flirtverhalten aus?",
    options: [
      {
        type: "text",
        label: "Ich bin ziemlich direkt",
        weights: { innocent: 1, cuck: 0, gooner: 3 },
      },
      {
        type: "text",
        label: "Ich merke meist gar nicht, wenn jemand flirtet",
        weights: { innocent: 3, cuck: 1, gooner: 0 },
      },
      {
        type: "text",
        label: "Ich flirte aus Versehen mit jedem",
        weights: { innocent: 1, cuck: 1, gooner: 2 },
      }
    ]
  },
  {
    id: "party",
    question: "Was machst du auf einer Party?",
    options: [
      {
        type: "text",
        label: "Ich unterhalte mich mit allen",
        weights: { innocent: 2, cuck: 1, gooner: 0 },
      },
      {
        type: "text",
        label: "Ich bleibe bei meinen Freunden",
        weights: { innocent: 3, cuck: 1, gooner: 0 },
      },
      {
        type: "text",
        label: "Ich lande irgendwie in einer komplett anderen Gruppe",
        weights: { innocent: 0, cuck: 1, gooner: 3 },
      }
    ]
  },
  {
    id: "early-sleep",
    question: "Du sagst du gehst früh schlafen",
    options: [
      {
        type: "text",
        label: "Und mache es tatsächlich",
        weights: { innocent: 3, cuck: 0, gooner: 0 },
      },
      {
        type: "text",
        label: "Manchmal klappt es",
        weights: { innocent: 1, cuck: 2, gooner: 1 },
      },
      {
        type: "text",
        label: "Eine tägliche Lüge",
        weights: { innocent: 0, cuck: 0, gooner: 3 },
      }
    ]
  },
  {
    id: "youtuber",
    question: "Welchen YouTuber hast du als Kind geguckt?",
    options: [
      {
        type: "image",
        label: "Rewi",
        alt: "Rewi",
        imageSrc: "/images/rewi.jpg",
        weights: { innocent: 0, cuck: 1, gooner: 3 }
      },
      {
        type: "image",
        label: "Paluten",
        alt: "Paluten",
        imageSrc: "/images/paluten.jpeg",
        weights: { innocent: 0, cuck: 3, gooner: 0 }
      },
      {
        type: "image",
        label: "Gronkh",
        alt: "Gronkh",
        imageSrc: "/images/gronkh.jpg",
        weights: { innocent: 3, cuck: 0, gooner: 0 }
      },
    ]
  }
]