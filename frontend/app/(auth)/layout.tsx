export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen items-center justify-center architectural-bg gradient-architect p-4">
      <div className="absolute inset-0 bg-gradient-to-br from-green-950/20 via-amber-950/10 to-green-900/20"></div>
      <div className="relative z-10 w-full">{children}</div>
    </div>
  )
}

