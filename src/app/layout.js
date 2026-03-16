import './globals.css'
import { Inter } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Rajesh N | Software Developer',
  description: 'Portfolio of Rajesh N - Software Developer specializing in Python, FastAPI, Django, REST APIs, and AI/ML applications including RAG pipelines and LLM integrations.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
