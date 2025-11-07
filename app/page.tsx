"use client";

import { useMemo, useState } from "react";

const greetings = [
  "Hi there!",
  "Hello, sunshine!",
  "Hey! Great to see you.",
  "Hi! Ready for a delightful day?",
  "Howdy, friend!"
];

const tips = [
  "Take a deep breath and stretch for a moment.",
  "Send a quick message to someone you appreciate.",
  "Try writing down one win from today.",
  "Enjoy a sip of water – hydration helps focus.",
  "Take sixty seconds for yourself: pause, smile, reset."
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  const greeting = greetings[index % greetings.length];
  const tip = tips[tipIndex % tips.length];

  const nextLabel = useMemo(
    () => (index === 0 ? "Say hi again" : "Another greeting"),
    [index]
  );

  return (
    <main>
      <h1>{greeting}</h1>
      <p>
        I&apos;m here whenever you need a quick burst of positivity. Tap the button
        to cycle through a handful of uplifting hellos.
      </p>
      <button
        type="button"
        onClick={() => {
          setIndex((prev) => prev + 1);
          if ((index + 1) % greetings.length === 0) {
            setTipIndex((prev) => prev + 1);
          }
        }}
      >
        {nextLabel}
      </button>
      <footer>{tip}</footer>
    </main>
  );
}
