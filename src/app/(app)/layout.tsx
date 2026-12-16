import { SiteBar, SiteCredit } from "@/features/redesign/site-bar"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-[#f2f2f2] text-[#0a0a0a]">
      <SiteBar />
      <main className="max-w-screen overflow-x-clip">{children}</main>
      <SiteCredit />
    </div>
  )
}
