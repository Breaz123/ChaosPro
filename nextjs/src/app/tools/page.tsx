import { strapiFetch } from "@/lib/strapi";
type Tool = { id:number; attributes:{ name:string; category:string; url:string; description:string } };
export default async function Tools(){
  const data = await strapiFetch<{ data: Tool[] }>("/api/tools");
  return (
    <main className="py-10">
      <h1 className="text-3xl font-bold mb-6">Tools Library</h1>
      <div className="grid gap-4 md:grid-cols-2">
        {data.data.map(t=>(
          <a key={t.id} href={t.attributes.url} target="_blank" className="rounded-xl border p-4 hover:shadow">
            <div className="text-xs opacity-60">{t.attributes.category}</div>
            <h3 className="text-lg font-semibold">{t.attributes.name}</h3>
            <p className="opacity-80">{t.attributes.description}</p>
          </a>
        ))}
      </div>
    </main>
  );
}


