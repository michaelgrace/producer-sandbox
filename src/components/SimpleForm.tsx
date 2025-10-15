'use client';

import { useState } from 'react';

interface SimpleFormProps {
  title: string;
  placeholder: string;
  buttonText: string;
  appName: string;
}

export default function SimpleForm({ title, placeholder, buttonText, appName }: SimpleFormProps) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Wire up to actual API endpoints
    setResult(`[${appName.toUpperCase()}] Submitted: "${input}" (API not connected yet)`);
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          className="w-full h-32 px-4 py-3 rounded bg-black/30 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-white/60"
        />
        <button
          type="submit"
          className="w-full py-3 px-6 bg-white text-black font-semibold rounded hover:bg-gray-100 transition"
        >
          {buttonText}
        </button>
      </form>
      
      {result && (
        <div className="mt-4 p-4 bg-black/40 rounded border border-white/20">
          <p className="text-sm font-mono">{result}</p>
        </div>
      )}
    </div>
  );
}
