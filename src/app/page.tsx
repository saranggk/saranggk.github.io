import { About } from "@/components/About";
import { Portrait } from "@/components/Portrait";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main className="mx-auto flex max-w-180 flex-col gap-12 px-6 pt-16 pb-20 sm:px-7 sm:pt-24 sm:pb-24">
      <header className="flex items-center gap-5 sm:gap-6">
        <Portrait />
        <div className="flex min-w-0 flex-col gap-2">
          <h1 className="font-serif text-[clamp(2rem,4.5vw,2.75rem)] leading-[1.05] font-normal tracking-[-0.02em]">
            {site.name}
          </h1>
          <nav
            aria-label="Elsewhere"
            className="flex flex-wrap gap-x-5 gap-y-1 font-sans text-[15px] text-amber"
          >
            <a href={site.links.github}>GitHub</a>
            <a href={site.links.linkedin}>LinkedIn</a>
            <a href={`mailto:${site.links.email}`}>{site.links.email}</a>
          </nav>
        </div>
      </header>

      <About />

      <footer className="hover-hint border-t border-rule pt-5 font-sans text-sm text-muted">
        <p>Point at an underlined name to read more.</p>
      </footer>
    </main>
  );
}
