import SimpleForm from '@/components/SimpleForm';

export default function CuratorPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-teal-700 text-white">
      <header className="p-6 border-b border-white/20">
        <h1 className="text-4xl font-bold">✂️ VideoCuts AI</h1>
        <p className="text-green-100">Curate perfect video moments</p>
      </header>
      
      <main className="container mx-auto p-8">
        <div className="max-w-2xl mx-auto bg-white/10 backdrop-blur-sm rounded-lg p-8">
          <h2 className="text-3xl font-bold mb-4">Video Curator</h2>
          <p className="mb-6 text-green-100">
            Search stock footage, create clips, and build perfect video sequences.
            Pexels integration powered.
          </p>
          
          <SimpleForm
            title="Search Stock Footage"
            placeholder="Enter search terms (e.g. 'sunset beach')..."
            buttonText="Find Footage"
            appName="curator"
          />
          
          <div className="mt-8 p-4 bg-black/20 rounded border border-green-300/30">
            <p className="text-sm text-green-200">
              <strong>TODO:</strong> Wire up to api-curator:1501 • Add Pexels search • Save to curator_db
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
