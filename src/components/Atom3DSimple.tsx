import React, { useEffect, useRef, useState } from 'react';
import { Element } from '../types/element';

interface Atom3DSimpleProps {
  element: Element;
  className?: string;
}

const Atom3DSimple: React.FC<Atom3DSimpleProps> = ({ element, className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const animationRef = useRef<number>();

  // Parse electron configuration to get electron distribution
  const parseElectronConfiguration = (config: string): number[] => {
    const shells: number[] = [0, 0, 0, 0, 0, 0, 0]; // 7 shells max
    const matches = config.match(/(\d+)([spdf])/g) || [];
    
    matches.forEach((match) => {
      const shell = parseInt(match[0]);
      const electrons = parseInt(match.match(/\d+/g)?.[1] || '0');
      
      if (shell <= 7) {
        shells[shell - 1] += electrons;
      }
    });
    
    return shells;
  };

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;
    let time = 0;

    // Set canvas size
    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animation function
    const animate = () => {
      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;

      // Clear canvas
      ctx.fillStyle = 'rgba(10, 10, 30, 0.1)';
      ctx.fillRect(0, 0, width, height);

      // Draw nucleus
      const nucleusRadius = 15;
      const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, nucleusRadius);
      gradient.addColorStop(0, '#ff6666');
      gradient.addColorStop(0.5, '#ff4444');
      gradient.addColorStop(1, '#cc2222');
      
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, nucleusRadius, 0, Math.PI * 2);
      ctx.fill();

      // Add nucleus glow
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#ff4444';
      ctx.fill();
      ctx.shadowBlur = 0;

      // Get electron configuration
      const electronShells = parseElectronConfiguration(element.electronConfiguration);

      // Draw electron orbits and electrons
      electronShells.forEach((electronCount, shellIndex) => {
        if (electronCount === 0) return;

        const shellRadius = 40 + shellIndex * 25;
        
        // Draw orbit
        ctx.strokeStyle = 'rgba(100, 100, 200, 0.3)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(centerX, centerY, shellRadius, 0, Math.PI * 2);
        ctx.stroke();

        // Draw electrons
        for (let i = 0; i < electronCount; i++) {
          const angle = (i / electronCount) * Math.PI * 2 + time * (0.01 + shellIndex * 0.002);
          const tiltAngle = (shellIndex % 3) * (Math.PI / 6);
          
          const x = centerX + Math.cos(angle) * shellRadius;
          const y = centerY + Math.sin(angle) * shellRadius * Math.cos(tiltAngle);
          
          // Draw electron with glow
          const electronGradient = ctx.createRadialGradient(x, y, 0, x, y, 4);
          electronGradient.addColorStop(0, '#6666ff');
          electronGradient.addColorStop(0.5, '#4444ff');
          electronGradient.addColorStop(1, '#2222aa');
          
          ctx.fillStyle = electronGradient;
          ctx.beginPath();
          ctx.arc(x, y, 3, 0, Math.PI * 2);
          ctx.fill();
          
          // Electron glow
          ctx.shadowBlur = 8;
          ctx.shadowColor = '#4444ff';
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Draw element label
      ctx.fillStyle = 'white';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`${element.symbol} (${element.number})`, centerX, height - 20);

      time += 1;
      animationRef.current = requestAnimationFrame(animate);
    };

    setIsLoading(false);
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [element]);

  return (
    <div className={`relative ${className}`}>
      <canvas 
        ref={canvasRef} 
        className="w-full h-full min-h-[400px]"
        style={{ background: 'linear-gradient(135deg, #0a0a1e 0%, #1a1a3e 100%)' }}
      />
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
          <div className="text-white text-center">
            <div className="w-8 h-8 border-2 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
            <p className="text-sm">Loading 3D Atom Model...</p>
          </div>
        </div>
      )}
      <div className="absolute bottom-4 left-4 text-white text-xs bg-black bg-opacity-50 p-2 rounded">
        <p>{element.name} ({element.symbol})</p>
        <p>Atomic Number: {element.number}</p>
        <p>Electrons: {element.number}</p>
      </div>
    </div>
  );
};

export default Atom3DSimple;
