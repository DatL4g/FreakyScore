import { EmoteTag } from "@/data/emotes"
import { FreakyType } from "@/data/questions"

export interface FreakyTypeResult {
  title: string;
  description: string;
  emote: EmoteTag;
}

export interface TriangleEvaluation {
  x: number;
  y: number;
  percentages: Record<FreakyType, number>;
  result: FreakyTypeResult;
}

export function evaluateScores(
  scores: Record<FreakyType, number>,
  size = 360,
  padding = 56
): TriangleEvaluation {
  const i = Math.max(0, scores.innocent);
  const c = Math.max(0, scores.cuck);
  const g = Math.max(0, scores.gooner);
  const total = i + c + g;

  const normI = total === 0 ? 1 / 3 : i / total;
  const normC = total === 0 ? 1 / 3 : c / total;
  const normG = total === 0 ? 1 / 3 : g / total;

  const pctI = Math.round(normI * 100);
  const pctC = Math.round(normC * 100);
  const pctG = Math.max(0, 100 - pctI - pctC);

  const width = size - padding * 2;
  const height = (width * Math.sqrt(3)) / 2;
  const offsetY = (size - height) / 2;

  const top = { x: size / 2, y: offsetY };
  const bottomLeft = { x: padding, y: offsetY + height };
  const bottomRight = { x: size - padding, y: offsetY + height };

  const x = normI * top.x + normC * bottomLeft.x + normG * bottomRight.x;
  const y = normI * top.y + normC * bottomLeft.y + normG * bottomRight.y;

  return {
    x,
    y,
    percentages: {
      innocent: pctI,
      cuck: pctC,
      gooner: pctG
    },
    result: determineResult(pctI, pctC, pctG)
  };
}

function determineResult(i: number, c: number, g: number): FreakyTypeResult {
  const scores = [
    { type: "innocent", value: i },
    { type: "cuck", value: c },
    { type: "gooner", value: g },
  ].sort((a, b) => b.value - a.value);
  const [first, second, third] = scores;

  if (first.value - third.value <= 12) {
    return {
      title: "Perfectly Balanced",
      description: "Du bist die perfekte Balance aus allen drei Welten",
      emote: "comfi",
    };
  }

  if (first.value >= 65 && first.value - second.value >= 20) {
    const dominantResults: Record<string, FreakyTypeResult> = {
      innocent: {
        title: "Reine Seele",
        description: "Du bist die absolute Unschuld",
        emote: "innocent",
      },
      cuck: {
        title: "Cuckstoel",
        description: "Mach es dir bequem, während du anderen zusiehst",
        emote: "comfi",
      },
      gooner: {
        title: "Edge-Master",
        description: "Die Frage ist nicht wann du Hand anlegst, sondern wann du sie ablegst",
        emote: "gooning",
      },
    };

    return dominantResults[first.type];
  }

  if (first.value >= 45 && first.value - second.value >= 15) {
    const results: Record<string, FreakyTypeResult> = {
      innocent: {
        title: "Innocent",
        description: "Du bist ziemlich brav. Fast schon verdächtig.",
        emote: "innocent",
      },
      cuck: {
        title: "Cuck",
        description: "Du bist the Cuck!",
        emote: "comfi",
      },
      gooner: {
        title: "Gooner",
        description: "Du bist ein wahrer Gooner",
        emote: "gooning",
      },
    };

    return results[first.type];
  }

  const pair = [first.type, second.type].sort().join("-");
  const mixedResults: Record<string, FreakyTypeResult> = {
    "cuck-innocent": {
      title: "Innocent-Cuck",
      description: "Eine unschuldige Seele mit ausgeprägten Cuck-Syndrom",
      emote: "innocent",
    },
    "cuck-gooner": {
      title: "Cuck-Gooner",
      description: "Du weißt was abgeht, schaust aber lieber zu",
      emote: "comfi",
    },
    "gooner-innocent": {
      title: "Innocent-Gooner",
      description: "Stille Gewässer sind tief...",
      emote: "gooning",
    },
  };

  return mixedResults[pair];
}