import { Fragment } from "react";
import terms from "../../content/terms.json";

// Same text as app.kaagazprint.com/terms: both sites read one terms.json.
function withLinks(text) {
  return text.split(/([\w.+-]+@[\w-]+\.[\w.]+)/).map((part, i) =>
    i % 2 ? <a key={i} href={`mailto:${part}`} className="text-brand hover:underline">{part}</a> : <Fragment key={i}>{part}</Fragment>,
  );
}

const TermsBody = () => (
  <div className="kp-section px-6 py-12 md:py-16">
    <div className="mx-auto max-w-3xl flex flex-col gap-6">
      <nav aria-label="Sections" className="kp-card">
        <p className="mb-3 font-semibold text-white">On this page</p>
        <ol className="grid gap-1.5 sm:grid-cols-2 list-decimal list-inside text-sm">
          {terms.sections.map((s) => (
            <li key={s.id}><a href={`#${s.id}`} className="text-gray-300 hover:text-white">{s.heading}</a></li>
          ))}
        </ol>
      </nav>
      {terms.sections.map((s, i) => (
        <section key={s.id} id={s.id} className="kp-card scroll-mt-24">
          <h2 className="text-xl md:text-2xl font-semibold text-white">{i + 1}. {s.heading}</h2>
          {s.paragraphs?.map((p, j) => <p key={j} className="mt-3 leading-relaxed text-gray-300">{withLinks(p)}</p>)}
          {s.bullets && (
            <ul className="mt-3 list-disc pl-5 flex flex-col gap-2 leading-relaxed text-gray-300">
              {s.bullets.map((b, j) => <li key={j}>{withLinks(b)}</li>)}
            </ul>
          )}
        </section>
      ))}
    </div>
  </div>
);

export default TermsBody;
