"use client";
import { useState } from "react";
export default function MoodMeter() {
  const [mood, setMood] = useState(3);
  return (
    <div className="rounded-xl border p-4">
      <div className="mb-2 text-sm">Hoe voel je je?</div>
      <input type="range" min={1} max={5} value={mood} onChange={(e)=>setMood(Number(e.target.value))} className="w-full"/>
      <div className="mt-2 text-sm opacity-70">Mood: {mood}/5</div>
    </div>
  );
}


