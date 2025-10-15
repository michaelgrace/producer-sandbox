import Head from 'next/head'

export default function Home() {
  return (
    <div>
      <Head>
        <title>Producer Sandbox</title>
      </Head>
      <main style={{ padding: 24 }}>
        <h1>Producer Sandbox</h1>
        <p>Welcome — this is your Next.js sandbox for UI migration.</p>
        <p>Place converted pages and components under <code>pages/</code> and <code>components/</code>.</p>
      </main>
    </div>
  )
}
