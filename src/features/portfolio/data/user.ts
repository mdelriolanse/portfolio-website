import type { User } from "@/features/portfolio/types/user"

export const USER: User = {
  firstName: "Mateo",
  lastName: "del Rio Lanse",
  displayName: "Mateo del Rio Lanse",
  username: "mdelriolanse",
  // TODO: set these to what you actually use — they feed the vCard and JSON-LD.
  gender: "male",
  pronouns: "he/him",
  bio: "GPU inference infrastructure and LLM safety research.",
  flipSentences: [
    "Shipped PrivateMind's Batch API on NVIDIA B200/B300 GPUs.",
    "Served frontier LLMs on distributed HGX boards.",
    "Co-authored Open Weight, Open Risk — a training-free jailbreak.",
    "Built Dispatch: findings in, ready-to-merge GitHub PRs out.",
    "Undergraduate, ECE @ Cornell.",
  ],
  address: "Ithaca, New York",
  // Left blank on purpose: a number on a résumé is not the same as a number on
  // a public page. To publish it, base64-encode E.164 (+19147582446).
  phoneNumberB64: "",
  emailB64: "bWQyMjkyQGNvcm5lbGwuZWR1", // md2292@cornell.edu
  website: "https://mdelriolanse.com",
  jobTitle: "Undergraduate, ECE @ Cornell",
  jobs: [
    {
      title: "Undergraduate, ECE",
      company: "Cornell",
      website: "https://www.cornell.edu",
    },
  ],
  about: `- I’m Mateo — an Electrical & Computer Engineering student at Cornell, working on the infrastructure that serves large models and the research that stress-tests them.
- At [Options Technology](https://www.options-it.com) I built [PrivateMind](https://www.privatemind.com/): an OpenAI-compatible Batch API, GPU load management, and production text-to-image on B200/B300 GPUs, then, part-time, its bot platform (computer-use harness, rolling context compression, RDP connector).
- At the [Cornell NLP Group](https://nlp.cornell.edu) I co-authored [Open Weight, Open Risk](https://www.aochongoliverli.com/open-weight-open-risk/), a training-free jailbreak that steers a target model’s chain-of-thought.
- Built [Dispatch](https://dispatch-eosin.vercel.app/), an agentic pentesting platform that won Best Developer Tool at the 2026 Cornell AI Hackathon.
`,
  // TODO: replace with your own images (see /public). The upstream avatar-lights
  // effect wants a matched set: light/dark × on/off.
  avatar: "/avatar.webp",
  avatarVariants: {
    lightOff: "/avatar-light-off.webp",
    lightOn: "/avatar-light-on.webp",
    darkOff: "/avatar-dark-off.webp",
    darkOn: "/avatar-dark-on.webp",
  },
  ogImage: "/og-image.png",
  namePronunciationUrl: "",
  timeZone: "America/New_York",
  keywords: [
    "mdelriolanse",
    "mateo del rio lanse",
    "mateo del rio",
    "cornell ece",
    "llm safety",
    "ai infrastructure",
  ],
  dateCreated: "2026-07-26", // YYYY-MM-DD
}
