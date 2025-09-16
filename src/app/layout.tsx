import './globals.css'
import { ReactNode } from 'react'
import Navbar from '../components/Navbar'
import Footer from '@/components/footer'

export const metadata = {
  title: 'Hassan website',
  description: 'Next.js 15, TypeScript, Tailwind CSS',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 max-w-7xl mx-auto p-6">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
