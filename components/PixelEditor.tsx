'use client';
import { useRef, useEffect, useState } from 'react';

export default function PixelEditor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [color, setColor] = useState('#ffffff');
  const [isDrawing, setIsDrawing] = useState(false);
  const size = 64;

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, size, size);
  }, []);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    const x = Math.floor((clientX - rect.left) * size / rect.width);
    const y = Math.floor((clientY - rect.top) * size / rect.height);
    return { x, y };
  };

  const draw = (x: number, y: number) => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, 1, 1);
  };

  const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDrawing(true);
    const { x, y } = getCoordinates(e);
    draw(x, y);
  };

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const { x, y } = getCoordinates(e);
    draw(x, y);
  };

  const handleEnd = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, size, size);
  };

  const saveAndMint = () => {
    const canvas = canvasRef.current!;
    const dataUrl = canvas.toDataURL('image/png');
    alert('✅ تصویر ذخیره شد!\n\nدر نسخه کامل اینجا TronWeb برای Mint استفاده میشه.\nآدرس ادمین: TQmay15kLBF3AhxZg6JTBYZ2TPg4VYxoGj');
    console.log('NFT DataURL ready:', dataUrl);
    // TODO: TronWeb mint function
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6 bg-zinc-900 rounded-2xl border border-zinc-700">
      <div className="text-2xl font-bold tracking-wider">PIXEL ART EDITOR 64×64</div>
      
      <canvas
        ref={canvasRef}
        width={size}
        height={size}
        className="pixel-canvas border-4 border-white shadow-2xl cursor-crosshair"
        style={{ width: '512px', height: '512px' }}
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
      />

      <div className="flex gap-4 items-center flex-wrap justify-center">
        <input 
          type="color" 
          value={color} 
          onChange={(e) => setColor(e.target.value)}
          className="w-12 h-12 bg-transparent border-2 border-white rounded"
        />
        <button onClick={clearCanvas} className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded font-medium">Clear</button>
        <button onClick={saveAndMint} className="px-8 py-3 bg-green-600 hover:bg-green-700 rounded font-bold text-lg">💎 Mint as NFT on TRON</button>
      </div>

      <p className="text-sm text-zinc-500 max-w-md text-center">فی ۱٪ به آدرس: TQmay15kLBF3AhxZg6JTBYZ2TPg4VYxoGj</p>
    </div>
  );
}