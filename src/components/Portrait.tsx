import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { site } from "@/lib/site";

// Drop a square-ish photo at public/me.jpg and it replaces the initials.
// Checked at build time, so the static export only references files that exist.
const PHOTO = "me.jpg";

export function Portrait() {
  const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", PHOTO));

  if (hasPhoto) {
    return (
      <Image
        src={`/${PHOTO}`}
        alt={`Photo of ${site.name}`}
        width={192}
        height={192}
        priority
        className="size-20 shrink-0 rounded-full object-cover ring-1 ring-card-border sm:size-24"
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className="flex size-20 shrink-0 items-center justify-center rounded-full bg-card font-sans text-xl font-semibold text-amber ring-1 ring-card-border sm:size-24 sm:text-2xl"
    >
      SK
    </div>
  );
}
