"use client";

import { HomeScreen } from "@/components/page/home-screen"
import { QuestionScreen } from "@/components/page/question-screen"
import { useState } from "react"

export default function Page() {
  const [screen, setScreen] = useState(0);

  return (
    <main className="min-h-screen flex flex-col p-4 bg-background">
      {screen === 0 && (
        <div className="flex-1 flex items-center justify-center">
          <HomeScreen onStart={() => setScreen(1)} />
        </div>
      )}

      {screen === 1 && (
        <QuestionScreen onComplete={() => {}} onHome={() => setScreen(0)} />
      )}
    </main>
  )
}

// <div className="flex min-h-svh p-6">
//       <div className="flex max-w-md min-w-0 flex-col gap-4 text-sm leading-loose">
//         <div>
//           <h1 className="font-medium">Project ready!</h1>
//           <p>You may now add components and start building.</p>
//           <p>We&apos;ve already added the button component for you.</p>
//           <Button className="mt-2">Button</Button>
//         </div>
//         <div className="font-mono text-xs text-muted-foreground">
//           (Press <kbd>d</kbd> to toggle dark mode)
//         </div>
//       </div>
//     </div>