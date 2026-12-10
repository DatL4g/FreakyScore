"use client";

import { HomeScreen } from "@/components/page/home-screen"
import { QuestionScreen } from "@/components/page/question-screen"
import { useState } from "react"

export default function Page() {
  const [started, setStarted] = useState(false)

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-background">
      {started ? (
        <QuestionScreen
          onComplete={() => {}}
          onBack={() => setStarted(false)}
        />
      ) : (
        <HomeScreen onStart={() => setStarted(true)} />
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