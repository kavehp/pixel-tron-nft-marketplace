'use client';
import PixelEditor from '../components/PixelEditor';

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white p-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-2">🕹️ PIXEL TRON NFT</h1>
        <p className="text-center text-zinc-400 mb-8">64×64 Pixel Art → Mint on TRON</p>
        <PixelEditor />
      </div>
    </main>
  );
}