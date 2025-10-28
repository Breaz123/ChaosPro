import Link from "next/link";
import { getArticles } from "@/lib/strapi";

export const revalidate = 60;

export default async function KennisbankPage() {
	const articles = await getArticles();

	return (
		<div className="mx-auto max-w-3xl px-6 py-16">
			<h1 className="text-3xl font-semibold mb-4 text-zinc-900">Kennisbank</h1>
			<p className="text-zinc-700 mb-8">
				Vind betrouwbare informatie over ADHD, ADD en andere neurodivergente profielen. Nieuwe artikelen worden regelmatig toegevoegd.
			</p>
			<div className="grid gap-4">
				{articles.length === 0 ? (
					<div className="rounded-lg border border-zinc-200 p-4 bg-white">
						<p className="font-medium text-zinc-900">Nog geen artikelen</p>
						<p className="text-sm text-zinc-600">
							Koppel Strapi via de variabele <code>NEXT_PUBLIC_STRAPI_URL</code> en maak content type "article" met entries.
						</p>
					</div>
				) : (
					articles.map(({ id, attributes }) => (
						<Link key={id} href={`/kennisbank/artikel/${attributes.slug}`} className="rounded-lg border border-zinc-200 p-4 bg-white hover:bg-violet-50">
							<span className="font-medium text-zinc-900">{attributes.title}</span>
							{attributes.excerpt ? (
								<p className="text-sm text-zinc-600">{attributes.excerpt}</p>
							) : null}
						</Link>
					))
				)}
			</div>
		</div>
	);
}
