import Link from "next/link"

import { SOCIAL } from "@/features/portfolio/data/social-links"

const frame =
  "mx-auto flex w-full max-w-[1500px] items-center justify-between gap-6 px-[clamp(1rem,3vw,2.5rem)]"

export function SiteBar() {
  return (
    <header className="bg-[#f2f2f2] pt-6 text-[#0a0a0a]">
      <div className={`${frame} text-[0.95rem]`}>
        <Link href="/" className="font-medium tracking-[-0.03em]">
          Mateo
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-[#5c5c5c]">
          <Link href="/blog" className="text-[#0a0a0a] hover:opacity-60">
            Blog
          </Link>
          <Link href="/resume" className="hover:text-[#0a0a0a]">
            Résumé
          </Link>
          <a
            href={SOCIAL.github.href}
            className="hover:text-[#0a0a0a]"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href={SOCIAL.linkedin.href}
            className="hover:text-[#0a0a0a]"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </header>
  )
}

export function SiteCredit() {
  return (
    <footer className="bg-[#f2f2f2] py-10 text-sm text-[#3a3a3a]">
      <p className="mx-auto w-full max-w-[1500px] px-[clamp(1rem,3vw,2.5rem)]">
        Design adapted from{" "}
        <a
          href="https://leonlin.de"
          className="underline decoration-[#0a0a0a]/25 underline-offset-4"
          target="_blank"
          rel="noreferrer"
        >
          leonlin.de
        </a>{" "}
        by Leon Lin.
      </p>
    </footer>
  )
}
