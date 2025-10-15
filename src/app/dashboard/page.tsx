import Link from 'next/link';

export default async function Dashboard() {
  // TODO: Replace with proper auth when ready
  // const supabase = await createClient();
  // const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-indigo-900 text-white p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">🔐 Dashboard</h1>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-4">Authentication Placeholder</h2>
          <p className="text-gray-300 mb-4">
            This dashboard will be replaced with proper authentication once we build out the auth system.
          </p>
          <p className="text-sm text-gray-400">
            <strong>TODO:</strong> Implement NextAuth.js or custom auth • Connect to interface_db • Add user profiles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/producer" className="p-6 bg-orange-600 hover:bg-orange-700 rounded-lg transition">
            <h3 className="text-xl font-bold mb-2">🎬 Producer</h3>
            <p className="text-sm text-orange-100">Go to Michelangelo AI</p>
          </Link>
          
          <Link href="/downloader" className="p-6 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
            <h3 className="text-xl font-bold mb-2">📥 Downloader</h3>
            <p className="text-sm text-blue-100">Go to Exponential.ist</p>
          </Link>
          
          <Link href="/curator" className="p-6 bg-green-600 hover:bg-green-700 rounded-lg transition">
            <h3 className="text-xl font-bold mb-2">✂️ Curator</h3>
            <p className="text-sm text-green-100">Go to VideoCuts AI</p>
          </Link>
        </div>

        <div className="mt-8 text-center">
          <Link href="/" className="text-gray-400 hover:text-white transition">
            ← Back to Domain Selector
          </Link>
        </div>
      </div>
    </div>
  );
}
