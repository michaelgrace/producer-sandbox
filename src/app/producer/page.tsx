import SimpleForm from '@/components/SimpleForm';

export default function ProducerPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-600 to-red-700 text-white">
      <header className="p-6 border-b border-white/20">
        <h1 className="text-4xl font-bold">🎬 Michelangelo AI</h1>
        <p className="text-orange-100">Transform scripts into videos</p>
      </header>
      
      <main className="container mx-auto p-8">
        <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-sm rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-4">Video Producer</h2>
          <p className="mb-6 text-orange-100">
            Create professional videos from text scripts. Our AI handles voiceover,
            music, effects, and rendering.
          </p>
          
          <SimpleForm
            title="Create Video from Script"
            placeholder="Paste your script here..."
            buttonText="Generate Video"
            appName="producer"
          />
          
          <div className="mt-8 p-4 bg-black/20 rounded border border-orange-300/30">
            <p className="text-sm text-orange-200">
              <strong>TODO:</strong> Wire up to api-producer:2501 • Add auth • Save to producer_db
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
