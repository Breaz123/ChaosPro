"use client";
import { useState } from "react";
type Task = { id:string; title:string; done:boolean };
export default function DailyPlanner(){
  const [tasks,setTasks]=useState<Task[]>([{id:"1",title:"Kickstart focus",done:false}]);
  function addTask(){ const t=prompt("Nieuwe taak"); if(!t) return; setTasks(p=>[...p,{id:crypto.randomUUID(),title:t,done:false}]);}
  function toggle(id:string){ setTasks(p=>p.map(t=>t.id===id?{...t,done:!t.done}:t));}
  return (
    <div className="rounded-xl border p-4">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold">Dagplanning</h3>
        <button className="rounded-xl border px-3 py-1 text-sm" onClick={addTask}>+ taak</button>
      </div>
      <ul className="space-y-2">
        {tasks.map(t=>(<li key={t.id} className="flex items-center gap-2">
          <input type="checkbox" checked={t.done} onChange={()=>toggle(t.id)} />
          <span className={t.done?"line-through opacity-60":""}>{t.title}</span>
        </li>))}
      </ul>
    </div>
  );
}


