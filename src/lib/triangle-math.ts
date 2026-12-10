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
  const max = Math.max(i, c, g);
  const min = Math.min(i, c, g);

  if (max - min <= 12) {
    return {
      title: "Ausgeglichen",
      description: "Du bist die perfekte Balance aus allen Typen",
      emote: "comfi"
    };
  }

  if (i >= c && i >= g) {
    return {
      title: "Innocent",
      description: "Du bist komplett brav",
      emote: "innocent"
    };
  }

  if (c >= i && c >= g) {
    return {
      title: "Cuck",
      description: "Du bist the Cuck!",
      emote: "comfi"
    };
  }

  return {
    title: "Gooner",
    description: "Du bist ein wahrer Gooner",
    emote: "gooning"
  };
}