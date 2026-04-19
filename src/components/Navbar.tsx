import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="flex justify-between px-6 py-4 bg-black text-white">
      <h1 className="text-2xl font-bold">MyStore</h1>

      <div className="space-x-6">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/admin">Admin</Link>
      </div>
    </nav>
  )
}