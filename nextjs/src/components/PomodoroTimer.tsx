"use client";
import { useEffect, useRef, useState } from "react";
function useTimer(initial=25*60){ const [t,setT]=useState(initial); const [run,setRun]=useState(false); useEffect(()=>{ if(!run) return; const id=setInterval(()=>setT(s=>Math.max(0,s-1)),1000); return ()=>clearInterval(id);},[run]); return {t,run,setRun,reset:()=>setT(initial)};}
export default function PomodoroTimer(){
  const {t,run,setRun,reset}=useTimer(); const m=String(Math.floor(t/60)).padStart(2,"0"); const s=String(t%60).padStart(2,"0");
  return (
    <div className="rounded-xl border p-6 text-center">
      <div className="text-5xl font-semibold mb-4 tracking-wider">{m}:{s}</div>
      <div className="flex items-center justify-center gap-2">
        <button className="rounded-xl bg-primary px-4 py-2" onClick={()=>setRun(!run)}>{run?"Pauzeer":"Start"}</button>
        <button className="rounded-xl border px-4 py-2" onClick={reset}>Reset</button>
      </div>
    </div>
  );
}


