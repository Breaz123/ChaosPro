import { strapiFetch } from "@/lib/strapi";
type Post = { id:number; attributes:{ title:string; body:string; slug:string; topic:string } };
export default async function Community(){
  const data = await strapiFetch<{ data: Post[] }>("/api/community-posts?populate=deep");
  return (
    <main className="py-10">
      <h1 className="text-3xl font-bold mb-6">Community</h1>
      <div className="grid gap-4">
        {data.data.map(p=>(
          <article key={p.id} className="rounded-xl border p-4">
            <div className="text-xs opacity-60">{p.attributes.topic}</div>
            <h3 className="text-lg font-semibold">{p.attributes.title}</h3>
            <div className="prose prose-sm" dangerouslySetInnerHTML={{ __html: p.attributes.body }} />
          </article>
        ))}
      </div>
    </main>
  );
}


