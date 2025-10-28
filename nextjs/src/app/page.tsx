import DailyPlanner from "@/components/DailyPlanner";
import MoodMeter from "@/components/MoodMeter";
import { Progress } from "@/components/ui/Progress";

export default async function Home(){
  return (
    <main className="py-10 space-y-6">
      <h1 className="text-3xl font-bold">Welkom bij ChaosPro</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <DailyPlanner />
        <MoodMeter />
      </div>
      <div className="space-y-2">
        <div className="text-sm">Dagprogressie</div>
        <Progress value={40} />
      </div>
      <a href="/focus" className="inline-block rounded-xl bg-primary px-4 py-2">Start Focus Mode</a>
    </main>
  );
}

import Link from "next/link";

export default function Home() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
			<main className="flex min-h-screen w-full max-w-3xl flex-col gap-8 py-24 px-8">
				<h1 className="text-4xl font-semibold text-zinc-900">Chaospro — Samen sterker met ADHD/ADD</h1>
				<p className="text-lg text-zinc-700 max-w-prose">
					Een plek in het Nederlands waar neurodivergente mensen informatie kunnen vinden en met elkaar kunnen communiceren.
				</p>
				<nav className="grid gap-3">
					<Link className="underline text-violet-700" href="/kennisbank">Kennisbank</Link>
					<Link className="underline text-violet-700" href="/forum">Forum</Link>
					<div className="flex gap-4">
						<Link className="rounded bg-violet-700 text-white px-4 py-2" href="/inloggen">Inloggen</Link>
						<Link className="rounded border border-zinc-300 px-4 py-2 text-zinc-800" href="/registreren">Registreren</Link>
					</div>
				</nav>
			</main>
		</div>
	);
}
