export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="grow relative">
      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-1/4 w-1/2 h-1/2 bg-navy-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 -right-1/4 w-1/2 h-1/2 bg-teal-600/10 rounded-full blur-[120px]" />
      </div>

      {children}
    </main>
  )
}
