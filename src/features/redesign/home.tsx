import type { Route } from "next"
import Link from "next/link"

import { AWARDS } from "@/features/portfolio/data/awards"
import { SOCIAL } from "@/features/portfolio/data/social-links"
import { USER } from "@/features/portfolio/data/user"

import { LocalClock } from "./local-clock"

const EMAIL = "md2292@cornell.edu"

const FEATURED = [
  {
    id: "open-weight",
    title: "Open weight, open risk",
    kicker: "Research",
    summary:
      "A training-free jailbreak. An uncensored model steers the target’s chain-of-thought until the answer complies.",
    detail:
      "Co-authored at the Cornell NLP Group. Fifteen open-weight models, 800 biosecurity and chemical-security requests.",
    href: "https://www.aochongoliverli.com/open-weight-open-risk/",
    action: "Publication",
    meta: "Co-author",
  },
  {
    id: "dispatch",
    title: "Dispatch",
    kicker: "Security",
    summary:
      "Agentic pentesting. Findings go in. Ready-to-merge GitHub pull requests come out.",
    detail:
      "Best Developer Tool at the 2026 Cornell AI Hackathon. Workers run in isolated sandboxes, then open the fix.",
    href: "https://dispatch-eosin.vercel.app/",
    action: "Site",
    meta: "Hackathon",
  },
  {
    id: "marko",
    title: "Marko",
    kicker: "Spatial",
    summary:
      "Indoor navigation from the phone camera, with no beacons and no floor-plan hardware.",
    detail:
      "2nd place at MLH Big Red Hacks 2026. Piloted in a multi-story Cornell building.",
    href: "https://trymarko.io",
    action: "Site",
    meta: "2nd place",
  },
] as const

const MORE = [
  {
    name: "Groundwork",
    description:
      "On-premises maintenance agent that turns fault signals into cited work orders.",
    href: "https://get-groundwork.vercel.app",
  },
  {
    name: "Stitch",
    description:
      "macOS IT assistant that rolls out, installs, and teaches company software.",
    href: "https://get-stitch.vercel.app/",
  },
  {
    name: "Debately",
    description:
      "Moderated debate platform with fact-checking and AI summaries.",
    href: "https://debately-delta.vercel.app/",
  },
  {
    name: "TensorAtelier",
    description:
      "Pluggable PyTorch interface with profiling and multi-accelerator support.",
    href: "https://github.com/mdelriolanse/tensor-atelier",
  },
  {
    name: "PrivateMind",
    description:
      "Batch inference and GPU load management on B200 and B300 GPUs.",
    href: "https://www.privatemind.com/",
  },
  {
    name: "Dispatch",
    description: "Agentic pentesting that opens the fix as a pull request.",
    href: "https://dispatch-eosin.vercel.app/",
  },
] as const

const frame = "mx-auto w-full max-w-[1500px] px-[clamp(1rem,3vw,2.5rem)]"

const POSTS = [
  {
    href: "/blog/groundwork",
    title: "How we built Groundwork",
    note: "An AI maintenance engineer that never leaves the plant.",
  },
  {
    href: "/blog/marko",
    title: "How Marko finds you inside a building",
    note: "Localization from the camera, without beacons.",
  },
  {
    href: "/blog/open-weight-open-risk",
    title: "Open weight, open risk",
    note: "Reasoning traces leak what the answer refuses.",
  },
] as const

export function RedesignHome() {
  const leadAwards = AWARDS.slice(0, 2)
  const restAwards = AWARDS.slice(2)

  return (
    <div className="bg-[#f2f2f2] text-[#0a0a0a] antialiased selection:bg-[#0a0a0a] selection:text-[#f2f2f2]">
      <header
        className={`${frame} flex items-start justify-between gap-6 pt-6 text-[0.95rem]`}
      >
        <p className="font-medium tracking-[-0.03em]">Mateo</p>
        <nav className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-[#5c5c5c]">
          <LocalClock />
          <Link href="/blog" className="text-[#0a0a0a] hover:opacity-60">
            Blog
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
      </header>

      <section className={`${frame} pt-10 pb-[clamp(4.5rem,12vw,8rem)]`}>
        <h1 className="max-w-[16ch] text-[clamp(3.4rem,8.6vw,7.6rem)] leading-[0.88] font-medium tracking-[-0.055em]">
          Mateo
          <br />
          del Rio Lanse
        </h1>
        <p className="mt-8 max-w-xl text-[clamp(1.15rem,1.6vw,1.45rem)] leading-snug tracking-[-0.02em]">
          I build the systems that serve large models, and the research that
          stress-tests them.
        </p>
        <p className="mt-3 text-[#5c5c5c]">{USER.jobTitle}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Pill href={`mailto:${EMAIL}`}>Email me</Pill>
          <Pill href={SOCIAL.github.href} tone="ghost" external>
            @{SOCIAL.github.handle}
          </Pill>
          <Pill href="/resume" tone="ghost">
            Résumé
          </Pill>
        </div>
      </section>

      <section
        className={`${frame} grid gap-12 pb-[clamp(4.5rem,12vw,9rem)] md:grid-cols-[1.1fr_0.9fr] md:items-end md:gap-20`}
      >
        <h2 className="text-[clamp(2.1rem,4.2vw,3.6rem)] leading-[1.02] font-medium tracking-[-0.045em]">
          I turn GPU clusters into reliable inference,{" "}
          <span className="font-semibold">and papers into measurements.</span>
        </h2>
        <div>
          <p className="max-w-md text-[1.05rem] leading-relaxed text-[#5c5c5c]">
            Electrical and computer engineering at Cornell. Inference
            infrastructure at Options Technology. Alignment research with the
            Cornell NLP Group.
          </p>
          <div className="mt-6">
            <Pill href="/blog">Read the notes</Pill>
          </div>
        </div>
      </section>

      <section className={`${frame} pb-[clamp(4.5rem,12vw,9rem)]`}>
        <div className="grid items-end gap-8 md:grid-cols-2">
          <h2 className="text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] font-medium tracking-[-0.05em]">
            PrivateMind
          </h2>
          <p className="max-w-xl text-[clamp(1.15rem,1.7vw,1.5rem)] leading-snug tracking-[-0.02em]">
            An OpenAI-compatible batch API and GPU load manager on NVIDIA B200
            and B300 boards, plus the bot platform that sits on top.
          </p>
        </div>
        <dl className="mt-14 grid gap-10 sm:grid-cols-2">
          <div>
            <dt className="text-[clamp(4.5rem,11vw,8.5rem)] leading-none font-medium tracking-[-0.06em]">
              133
            </dt>
            <dd className="mt-3 text-[#5c5c5c]">Pull requests merged</dd>
          </div>
          <div>
            <dt className="text-[clamp(4.5rem,11vw,8.5rem)] leading-none font-medium tracking-[-0.06em]">
              B200
            </dt>
            <dd className="mt-3 text-[#5c5c5c]">And B300 GPUs in production</dd>
          </div>
        </dl>
        <div className="mt-10 flex flex-wrap gap-6 text-[1.05rem]">
          <TextLink href="https://www.privatemind.com/">
            privatemind.com
          </TextLink>
          <TextLink href="https://www.options-it.com/">
            Options Technology
          </TextLink>
        </div>
      </section>

      <div className="bg-[#0a0a0a] text-[#f2f2f2]">
        {FEATURED.map((item) => (
          <section key={item.id} className={frame}>
            <div className="grid gap-8 border-t border-white/18 py-[clamp(3.5rem,8vw,6.5rem)] md:grid-cols-[1.05fr_0.95fr] md:items-end">
              <div>
                <p className="mb-4 text-sm tracking-[0.14em] text-white/70 uppercase">
                  {item.kicker}
                </p>
                <h2 className="text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.92] font-medium tracking-[-0.05em] text-balance">
                  {item.title}
                </h2>
              </div>
              <div>
                <p className="text-[clamp(1.2rem,1.8vw,1.55rem)] leading-snug tracking-[-0.02em]">
                  {item.summary}
                </p>
                <p className="mt-4 max-w-md text-white/75">{item.detail}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Pill href={item.href} tone="invert" external>
                    {item.action}
                  </Pill>
                  <span className="inline-flex items-center rounded-full px-4 py-2 text-[0.95rem] text-white/80 ring-1 ring-white/25">
                    {item.meta}
                  </span>
                </div>
              </div>
            </div>
          </section>
        ))}

        <section className={`${frame} py-[clamp(4rem,9vw,7rem)]`}>
          <div className="mb-10 flex items-end justify-between gap-6">
            <h2 className="text-[clamp(2.6rem,5vw,4.4rem)] leading-none font-medium tracking-[-0.045em]">
              Selected work
            </h2>
            <a
              href={SOCIAL.github.href}
              className="text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
              target="_blank"
              rel="noreferrer"
            >
              All repositories
            </a>
          </div>
          <ul>
            {MORE.map((repo) => (
              <li key={repo.name} className="border-t border-white/12">
                <a
                  href={repo.href}
                  target="_blank"
                  rel="noreferrer"
                  className="grid gap-2 py-6 md:grid-cols-[16rem_1fr_auto] md:items-baseline md:gap-8"
                >
                  <span className="text-[clamp(1.6rem,2.4vw,2.15rem)] tracking-[-0.04em]">
                    {repo.name}
                  </span>
                  <span className="text-white/75">{repo.description}</span>
                  <span className="text-sm text-white/70">Site</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${frame} pt-4 pb-[clamp(4rem,9vw,7rem)]`}>
          <h2 className="text-[clamp(2.6rem,5vw,4.4rem)] leading-none font-medium tracking-[-0.045em]">
            Recognition
          </h2>
          <ul className="mt-10 border-t border-white/12">
            {leadAwards.map((award) => (
              <li key={award.id} className="border-b border-white/12">
                <a
                  href={award.referenceLink ?? "/blog"}
                  className="flex items-baseline justify-between gap-6 py-7"
                  {...(award.referenceLink?.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  <span className="text-[clamp(1.5rem,2.6vw,2.2rem)] tracking-[-0.03em]">
                    {award.prize}
                    <span className="mt-1 block text-base text-white/75">
                      {award.title}
                    </span>
                  </span>
                  <span aria-hidden className="text-white/70">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid gap-6 sm:grid-cols-3">
            {restAwards.map((award) => (
              <li key={award.id}>
                <p className="text-lg tracking-[-0.03em]">{award.prize}</p>
                <p className="mt-1 text-sm text-white/75">{award.title}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="bg-[#f2f2f2] py-[clamp(4rem,9vw,7rem)]">
        <div className={frame}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-[clamp(3rem,7vw,6rem)] leading-none font-medium tracking-[-0.05em]">
              Notes
            </h2>
            <Pill href="/blog">See the blog</Pill>
          </div>
          <ul className="mt-10 flex gap-4 overflow-x-auto pb-2">
            {POSTS.map((post) => (
              <li
                key={post.href}
                className="w-[min(78vw,28rem)] shrink-0 md:w-auto md:min-w-0 md:flex-1"
              >
                <Link
                  href={post.href}
                  className="block h-full rounded-[10px] bg-[#e2e2e2] p-6 hover:bg-[#d8d8d8]"
                >
                  <p className="text-[clamp(1.4rem,2vw,1.8rem)] leading-tight tracking-[-0.03em]">
                    {post.title}
                  </p>
                  <p className="mt-4 text-[#5c5c5c]">{post.note}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="bg-[#f2f2f2] pt-8 pb-10">
        <div className={frame}>
          <p className="text-[clamp(1.6rem,3vw,2.2rem)] tracking-[-0.03em]">
            Building something? Write me.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Pill href={SOCIAL.linkedin.href} tone="ghost" external>
              LinkedIn
            </Pill>
            <Pill href={SOCIAL.github.href} tone="ghost" external>
              GitHub
            </Pill>
          </div>
          <a
            href={`mailto:${EMAIL}`}
            className="mt-12 block text-[clamp(3.2rem,9vw,8rem)] leading-[0.9] font-medium tracking-[-0.055em] break-all hover:opacity-70"
          >
            md2292@
            <br />
            cornell.edu
          </a>
          <p className="mt-16 max-w-md text-sm text-[#3a3a3a]">
            Design adapted from{" "}
            <a
              href="https://leonlin.de"
              className="underline decoration-[#0a0a0a]/25 underline-offset-4 hover:text-[#0a0a0a]"
              target="_blank"
              rel="noreferrer"
            >
              leonlin.de
            </a>{" "}
            by Leon Lin.
          </p>
        </div>
      </footer>
    </div>
  )
}

function Pill({
  href,
  children,
  tone = "solid",
  external = false,
}: {
  href: string
  children: React.ReactNode
  tone?: "solid" | "ghost" | "ghost-dark" | "invert"
  external?: boolean
}) {
  const className = {
    solid: "bg-[#0a0a0a] text-[#f2f2f2] hover:bg-[#222]",
    ghost: "text-[#5c5c5c] ring-1 ring-[#0a0a0a]/15 hover:text-[#0a0a0a]",
    "ghost-dark": "text-white/70 ring-1 ring-white/20 hover:text-white",
    invert: "bg-[#f2f2f2] text-[#0a0a0a] hover:bg-white",
  }[tone]

  const classes = `inline-flex items-center rounded-full px-4 py-2 text-[0.95rem] transition-colors ${className}`

  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http")
          ? { target: "_blank", rel: "noreferrer" }
          : {})}
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href as Route} className={classes}>
      {children}
    </Link>
  )
}

function TextLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline decoration-[#0a0a0a]/30 underline-offset-4 hover:opacity-60"
    >
      {children}
    </a>
  )
}
