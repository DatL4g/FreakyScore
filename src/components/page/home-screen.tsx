"use client";

import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Emote } from "@/components/emote"

interface HomeScreenProps {
  onStart: () => void;
}

export function HomeScreen({ onStart } : HomeScreenProps) {
  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center space-y-8">

      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Innocent, Cuck oder Gooner?
          </h1>
        </div>
        <p className="text-muted-foreground text-base max-w-md mx-auto">
          Beantworte kurze Fragen und finde heraus, wo du im magischen Dreieck landest
        </p>
      </div>

      <div className="w-full grid grid-cols-3 gap-2 sm:gap-4">
        <Card className="bg-muted/50 border-none shadow-none">
          <CardHeader className="p-4 sm:p-6 flex flex-col items-center text-center space-y-2">
            <Emote tag="innocent" className="h-10 w-10" />
            <CardTitle className="text-base">Innocent</CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-muted/50 border-none shadow-none">
          <CardHeader className="p-4 sm:p-6 flex flex-col items-center text-center space-y-2">
            <Emote tag="comfi" className="h-10 w-10" />
            <CardTitle className="text-base">Cuck</CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-muted/50 border-none shadow-none">
          <CardHeader className="p-4 sm:p-6 flex flex-col items-center text-center space-y-2">
            <Emote tag="gooning" className="h-10 w-10" />
            <CardTitle className="text-base">Gooner</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Button size="lg" className="w-full sm:w-auto px-8" onClick={onStart}>Starten</Button>
    </div>
  );
}