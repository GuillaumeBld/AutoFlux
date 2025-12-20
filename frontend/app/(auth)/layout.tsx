export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-black via-gray-950 to-black p-4 relative">
      <div className="absolute inset-0 architect-blueprint-major opacity-40"></div>
      <div className="absolute inset-0 architect-blueprint opacity-20"></div>
      <div className="relative z-10 w-full max-w-md">
        {children}
      </div>
    </div>
  )
}

