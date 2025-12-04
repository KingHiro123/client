// components/HighlightSection.tsx
import { highlights } from "@/data/highlights";

export default function HighlightSection() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h2 className="text-2xl font-bold tracking-tight text-stone-900">
        Why visit our farm?
      </h2>
      <p className="mt-2 max-w-xl text-stone-700 text-sm">
        Whether you are here for the strawberries, the scenery, or a quiet day
        out of the city, there is something for everyone.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl bg-white p-4 shadow-sm border border-red-50"
          >
            <h3 className="text-sm font-semibold text-stone-900">
              {item.title}
            </h3>
            <p className="mt-2 text-xs text-stone-700">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
