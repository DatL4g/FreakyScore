"use client";

import { FreakyType } from "@/data/questions"
import { Emote } from "@/components/emote"
import { FreakyTypeResult, TriangleEvaluation } from "@/lib/triangle-math"

interface TernaryChartProps {
  size: number;
  padding: number;
  results: TriangleEvaluation
}

export function TernaryChart({ size, padding, results }: TernaryChartProps) {
  const width = size - padding * 2;
  const height = (width * Math.sqrt(3)) / 2;
  const offsetY = (size - height) / 2;

  const top = { x: size / 2, y: offsetY };
  const bottomLeft = { x: padding, y: offsetY + height };
  const bottomRight = { x: size - padding, y: offsetY + height };
  const center = { x: size / 2, y: offsetY + (height * 2) / 3 };

  return (
    <div className="w-full max-w-sm mx-auto">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full h-auto overflow-visible select-none"
      >
        {/* Äußeres Dreieck */}
        <polygon
          points={`${top.x},${top.y} ${bottomLeft.x},${bottomLeft.y} ${bottomRight.x},${bottomRight.y}`}
          className="fill-muted/50 stroke-border stroke-2"
        />

        {/* Innere Trennlinien zum Schwerpunkt (Sektoren) */}
        <line
          x1={top.x}
          y1={top.y}
          x2={center.x}
          y2={center.y}
          className="stroke-border/60 stroke-1"
          strokeDasharray="4 4"
        />
        <line
          x1={bottomLeft.x}
          y1={bottomLeft.y}
          x2={center.x}
          y2={center.y}
          className="stroke-border/60 stroke-1"
          strokeDasharray="4 4"
        />
        <line
          x1={bottomRight.x}
          y1={bottomRight.y}
          x2={center.x}
          y2={center.y}
          className="stroke-border/60 stroke-1"
          strokeDasharray="4 4"
        />

        {/* Ecke Oben: Innocent */}
        <foreignObject x={top.x - 45} y={top.y - 52} width="90" height="48">
          <div className="flex flex-col items-center justify-center text-center">
            <Emote tag="innocent" className="h-6 w-6" />
            <span className="text-[11px] font-semibold tracking-tight">
              Innocent {results.percentages.innocent}%
            </span>
          </div>
        </foreignObject>

        {/* Ecke Unten Links: Cuck */}
        <foreignObject
          x={bottomLeft.x - 45}
          y={bottomLeft.y + 8}
          width="90"
          height="48"
        >
          <div className="flex flex-col items-center justify-center text-center">
            <Emote tag="comfi" className="h-6 w-6" />
            <span className="text-[11px] font-semibold tracking-tight">
              Cuck {results.percentages.cuck}%
            </span>
          </div>
        </foreignObject>

        {/* Ecke Unten Rechts: Gooner */}
        <foreignObject
          x={bottomRight.x - 45}
          y={bottomRight.y + 8}
          width="90"
          height="48"
        >
          <div className="flex flex-col items-center justify-center text-center">
            <Emote tag="gooning" className="h-6 w-6" />
            <span className="text-[11px] font-semibold tracking-tight">
              Gooner {results.percentages.gooner}%
            </span>
          </div>
        </foreignObject>

        {/* Pulsierender Außenring & Positions-Punkt */}
        <circle
          cx={results.x}
          cy={results.y}
          r="14"
          className="fill-primary/20 animate-pulse"
        />
        <circle
          cx={results.x}
          cy={results.y}
          r="7"
          className="fill-primary stroke-background stroke-2"
        />
      </svg>
    </div>
  )
}