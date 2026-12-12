import React, { useRef, useEffect, useMemo } from 'react';

interface LetterGlitchProps {
  glitchColors?: string[];
  className?: string;
  glitchSpeed?: number;
  centerVignette?: boolean;
  outerVignette?: boolean;
  smooth?: boolean;
  characters?: string;
}

interface Letter {
  char: string;
  color: string;
  targetColor: string;
  colorProgress: number;
}

const LetterGlitch: React.FC<LetterGlitchProps> = ({
  glitchColors = ['#ff8c00', '#ef4444', '#e65100'],
  className = '',
  glitchSpeed = 50,
  centerVignette = false,
  outerVignette = false,
  smooth = true,
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$&*()-_+=/[]{};:<>.,0123456789'
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const letters = useRef<Letter[]>([]);
  const grid = useRef({ columns: 0, rows: 0 });
  const context = useRef<CanvasRenderingContext2D | null>(null);
  const lastGlitchTime = useRef(Date.now());

  const lettersAndSymbols = useMemo(() => Array.from(characters), [characters]);
  const fontSize = 14;
  const charWidth = 14; // Increased from 10 to reduce density
  const charHeight = 24; // Increased from 20 to reduce density

  const getRandomChar = () => lettersAndSymbols[Math.floor(Math.random() * lettersAndSymbols.length)];
  const getRandomColor = () => glitchColors[Math.floor(Math.random() * glitchColors.length)];

  const colorCache = useMemo(() => {
    const cache: Record<string, { r: number; g: number; b: number }> = {};
    glitchColors.forEach(color => {
      if (color.startsWith('#')) {
        const hex = color.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        cache[color] = { r, g, b };
      }
    });
    return cache;
  }, [glitchColors]);

  const interpolateColor = (start: { r: number; g: number; b: number }, end: { r: number; g: number; b: number }, factor: number) => {
    return `rgb(${Math.round(start.r + (end.r - start.r) * factor)}, ${Math.round(start.g + (end.g - start.g) * factor)}, ${Math.round(start.b + (end.b - start.b) * factor)})`;
  };

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const parent = canvas.parentElement;
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap DPR at 2 for performance
    const rect = parent.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    if (context.current) context.current.setTransform(dpr, 0, 0, dpr, 0, 0);
    grid.current = { columns: Math.ceil(rect.width / charWidth), rows: Math.ceil(rect.height / charHeight) };
    letters.current = Array.from({ length: grid.current.columns * grid.current.rows }, () => ({
      char: getRandomChar(), color: getRandomColor(), targetColor: getRandomColor(), colorProgress: 1
    }));
  };

  const drawLetters = () => {
    if (!context.current || !canvasRef.current || letters.current.length === 0) return;
    const ctx = context.current;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`;
    ctx.textBaseline = 'top';
    
    // Performance optimization: Batch drawing if possible? 
    // For simplicity and color variance, we stick to this but optimize the loop.
    for (let i = 0; i < letters.current.length; i++) {
        const letter = letters.current[i];
        const x = (i % grid.current.columns) * charWidth;
        const y = Math.floor(i / grid.current.columns) * charHeight;
        ctx.fillStyle = letter.color;
        ctx.fillText(letter.char, x, y);
    }
  };

  const updateLetters = () => {
    const updateCount = Math.max(1, Math.floor(letters.current.length * 0.03)); // Reduced from 5%
    for (let i = 0; i < updateCount; i++) {
      const index = Math.floor(Math.random() * letters.current.length);
      if (!letters.current[index]) continue;
      letters.current[index].char = getRandomChar();
      letters.current[index].targetColor = getRandomColor();
      if (!smooth) { 
        letters.current[index].color = letters.current[index].targetColor; 
        letters.current[index].colorProgress = 1; 
      } else { 
        letters.current[index].colorProgress = 0; 
      }
    }
  };

  const animate = () => {
    const now = Date.now();
    let changed = false;

    if (now - lastGlitchTime.current >= glitchSpeed) { 
        updateLetters(); 
        lastGlitchTime.current = now;
        changed = true;
    }

    if (smooth) {
      for (let i = 0; i < letters.current.length; i++) {
        const letter = letters.current[i];
        if (letter.colorProgress < 1) {
          letter.colorProgress += 0.04;
          const start = colorCache[letter.color] || colorCache[glitchColors[0]];
          const end = colorCache[letter.targetColor] || colorCache[glitchColors[0]];
          if (start && end) { 
            letter.color = interpolateColor(start, end, Math.min(1, letter.colorProgress)); 
            changed = true; 
          }
        }
      }
    }
    
    if (changed) {
        drawLetters();
    }
    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    context.current = canvasRef.current?.getContext('2d', { alpha: false }) || null;
    resizeCanvas();
    drawLetters();
    animate();
    
    let resizeTimer: number;
    const handleResize = () => { 
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
            cancelAnimationFrame(animationRef.current); 
            resizeCanvas();
            drawLetters();
            animate(); 
        }, 200);
    };
    
    window.addEventListener('resize', handleResize);
    return () => { 
        cancelAnimationFrame(animationRef.current); 
        window.removeEventListener('resize', handleResize); 
    };
  }, [glitchSpeed, smooth, colorCache]);

  return (
    <div className={`w-full h-full relative overflow-hidden ${className}`} style={{ backgroundColor: 'transparent' }}>
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />
      {outerVignette && <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle, transparent 70%, #0a0505 100%)' }} />}
      {centerVignette && <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(10, 5, 5,0.7) 0%, transparent 70%)' }} />}
    </div>
  );
};

export default React.memo(LetterGlitch);
