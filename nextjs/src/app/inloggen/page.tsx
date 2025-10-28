export default function InloggenPage() {
	return (
		<div className="mx-auto max-w-sm px-6 py-16">
			<h1 className="text-3xl font-semibold mb-6 text-zinc-900">Inloggen</h1>
			<form className="grid gap-4">
				<input className="rounded border border-zinc-300 p-2 bg-white" placeholder="E-mail" type="email" />
				<input className="rounded border border-zinc-300 p-2 bg-white" placeholder="Wachtwoord" type="password" />
				<button className="rounded bg-violet-700 text-white py-2">Inloggen</button>
			</form>
			<p className="mt-4 text-sm text-zinc-600">Nog geen account? <a href="/registreren" className="underline text-violet-700">Registreren</a></p>
		</div>
	);
}
