export default function PagesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto w-full max-w-[1500px] px-[clamp(1rem,3vw,2.5rem)] pt-12">
      <div className="max-w-3xl">{children}</div>
    </div>
  )
}
