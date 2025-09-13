export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="py-16 flex items-center justify-center bg-gray-100">
      <div className="max-w-md w-full space-y-8">
        {children}
      </div>
    </div>
  )
}