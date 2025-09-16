'use client'

// rafce
import Link from 'next/link'

const Navbar = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-blue-600">Hassan</h1>
        <nav className="space-x-6">
          <Link href="/" className="hover:text-blue-500 font-medium">Home</Link>
          <Link href="/about" className="hover:text-blue-500 font-medium">About</Link>
          <Link href="/contact" className="hover:text-blue-500 font-medium">Contact</Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
