import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-205 flex-col justify-center gap-6 px-6 sm:px-7">
      <h1 className="text-[clamp(2.5rem,6vw,4rem)] leading-[1.02] tracking-[-0.02em]">
        Nothing lives here.
      </h1>
      <p className="text-[clamp(1.25rem,2.4vw,1.625rem)] leading-[1.5] text-muted">
        This page doesn&apos;t exist. Everything on this site is on one page.
      </p>
      <p className="font-sans text-base">
        <Link href="/" className="lk text-ink">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
