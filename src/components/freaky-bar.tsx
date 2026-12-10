"use client";

import { FreakyType } from "@/data/questions"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts"

interface FreakyBarProps {
  percentages: Record<FreakyType, number>;
}

const chartConfig = {
  percentage: {
    label: "Anteil"
  },
  "innocent": {
    label: "Innocent",
    color: 'var(--chart-1)'
  },
  "cuck": {
    label: "Cuck",
    color: 'var(--chart-2)'
  },
  "gooner": {
    label: "Gooner",
    color: 'var(--chart-3)'
  }
} satisfies ChartConfig;

interface CustomYAxisTickProps {
  x?: number;
  y?: number;
  payload?: {
    value: FreakyType;
  }
}

function CustomYAxisTick({ x = 0, y = 0, payload }: CustomYAxisTickProps) {
  if (!payload) return null;

  const freakyType = payload.value;
  const label = chartConfig[freakyType]?.label ?? freakyType;

  return (
    <g transform={`translate(${x},${y})`}>
      <foreignObject x={-88} y={-12} width={82} height={24}>
        <div className="flex items-center justify-end gap-1.5 h-full">
          <span className="text-xs font-medium text-foreground">{label}</span>
        </div>
      </foreignObject>
    </g>
  );
}

export function FreakyBar({ percentages }: FreakyBarProps) {
  const chartData = [
    {
      freakyType: "Innocent",
      percentage: percentages.innocent,
      label: `${percentages.innocent}%`,
      fill: 'var(--color-innocent)'
    },
    {
      freakyType: "Cuck",
      percentage: percentages.cuck,
      label: `${percentages.cuck}%`,
      fill: 'var(--color-cuck)'
    },
    {
      freakyType: "Gooner",
      percentage: percentages.gooner,
      label: `${percentages.gooner}%`,
      fill: 'var(--color-gooner)'
    }
  ];

  return (
    <ChartContainer config={chartConfig} className="h-40 w-full">
      <BarChart
        accessibilityLayer
        data={chartData}
        layout="vertical"
        margin={{ left: 8, right: 42 }}>

        <YAxis
          dataKey="freakyType"
          type="category"
          tickLine={false}
          axisLine={false}
          width={88}
          tick={<CustomYAxisTick />} />
        <XAxis dataKey="percentage" type="number" domain={[0, 100]} hide />

        <ChartTooltip cursor={false} content={ <ChartTooltipContent hideLabel /> } />

        <Bar dataKey="percentage" radius={6} barSize={24} background={{ fill: 'var(--muted)', radius: 6 }}>
          <LabelList
            dataKey="label"
            position="right"
            offset={8}
            className="fill-foreground text-xs" />
        </Bar>
      </BarChart>
    </ChartContainer>
  )
}