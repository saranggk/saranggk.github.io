import { About } from "@/components/About";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-205 flex-col gap-16 px-6 pt-20 pb-20 sm:px-7 sm:pt-32 sm:pb-24">
      <About />

      <footer className="flex flex-col gap-4 border-t border-rule pt-6 font-sans text-[15px] text-muted">
        <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-6 gap-y-2 text-base text-amber">
          <a href={site.links.github}>GitHub</a>
          <a href={site.links.linkedin}>LinkedIn</a>
          <a href={`mailto:${site.links.email}`}>{site.links.email}</a>
        </nav>
        <p className="hover-hint">Point at an underlined name to read more.</p>
      </footer>
    </main>
  );
}
