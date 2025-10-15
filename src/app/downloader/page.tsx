import SimpleForm from '@/components/SimpleForm';

export default function DownloaderPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-cyan-700 text-white">
      <header className="p-6 border-b border-white/20">
        <h1 className="text-4xl font-bold">📥 Exponential.ist</h1>
        <p className="text-blue-100">Import & analyze exponential content</p>
      </header>
      
      <main className="container mx-auto p-8">
        <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-sm rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-4">Content Downloader</h2>
          <p className="mb-6 text-blue-100">
            Import videos from YouTube, extract transcripts, and analyze with RAGFlow.
            Build your exponential content library.
          </p>
          
          <SimpleForm
            title="Import YouTube Video"
            placeholder="Paste YouTube URL..."
            buttonText="Download & Analyze"
            appName="downloader"
          />
          
          <div className="mt-8 p-4 bg-black/20 rounded border border-blue-300/30">
            <p className="text-sm text-blue-200">
              <strong>TODO:</strong> Wire up to api-downloader:58000 • Add RAGFlow integration • Save to downloader_db
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
