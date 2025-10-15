import { Metadata } from "next";
import Link from 'next/link';

// required by Nextra
export const metadata: Metadata = {
  title: "Creator's Studio AI - Domain Selector",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gradient-to-br from-purple-900 to-indigo-900 text-white">
      <h1 className="text-6xl font-bold mb-8">Creator&apos;s Studio AI</h1>
      <p className="text-xl mb-12 text-gray-300">Orchestrate your entire creative workflow</p>
      
      <div className="grid grid-cols-2 gap-6 w-full max-w-2xl">
        <Link href="/producer" className="p-8 bg-white/10 hover:bg-white/20 rounded-lg transition">
          <h2 className="text-2xl font-bold mb-2">🎬 Producer</h2>
          <p className="text-gray-300">Create videos from scripts</p>
          <p className="text-sm text-gray-400 mt-2">michaelangeloai.com</p>
        </Link>
        
        <Link href="/downloader" className="p-8 bg-white/10 hover:bg-white/20 rounded-lg transition">
          <h2 className="text-2xl font-bold mb-2">📥 Downloader</h2>
          <p className="text-gray-300">Import & analyze content</p>
          <p className="text-sm text-gray-400 mt-2">exponential.ist</p>
        </Link>
        
        <Link href="/curator" className="p-8 bg-white/10 hover:bg-white/20 rounded-lg transition">
          <h2 className="text-2xl font-bold mb-2">✂️ Curator</h2>
          <p className="text-gray-300">Edit & refine clips</p>
          <p className="text-sm text-gray-400 mt-2">videocutsai.com</p>
        </Link>
        
        <Link href="/dashboard" className="p-8 bg-green-600 hover:bg-green-700 rounded-lg transition">
          <h2 className="text-2xl font-bold mb-2">🔐 Dashboard</h2>
          <p className="text-gray-300">Access your account</p>
        </Link>
      </div>
      
      <p className="mt-12 text-sm text-gray-400">Domain selector for development only</p>
      <p className="text-xs text-gray-500 mt-2">In production, Nginx will route domains to these pages automatically</p>
    </main>
  );
}
