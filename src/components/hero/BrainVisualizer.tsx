import React, { useState, useEffect, useRef } from 'react';
import { Layers, Activity, Zap, RotateCcw } from 'lucide-react';
import { ImagingModality } from '../../types';

interface BrainVisualizerProps {
  onModalityChange?: (modality: ImagingModality) => void;
}

export const BrainVisualizer: React.FC<BrainVisualizerProps> = ({ onModalityChange }) => {
  const [activeModality, setActiveModality] = useState<ImagingModality>('mri');
  const [isRotating, setIsRotating] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = Math.min(centerX, centerY) * 0.65;

      if (isRotating) {
        angle += 0.012;
      }

      // Background Grid Lines
      ctx.strokeStyle = 'rgba(0, 163, 181, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 30) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Save Canvas State Matrix
      ctx.save();
      ctx.translate(centerX, centerY);

      // Draw Anatomical Brain Contour
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 2; a += 0.04) {
        const rOffset = Math.sin(a * 5 + angle) * 10 + Math.cos(a * 8) * 6;
        const r = radius + rOffset;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * (r * 0.82);
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      if (activeModality === 'mri') {
        // --- 3D MRI Structural Scan Mode ---
        ctx.fillStyle = 'rgba(11, 27, 61, 0.95)';
        ctx.fill();

        ctx.strokeStyle = '#00A3B5';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Internal Gyri Sulci Lines
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0, 163, 181, 0.35)';
        ctx.lineWidth = 1.5;
        for (let i = -radius * 0.6; i <= radius * 0.6; i += 22) {
          const curveOffset = Math.sin(i * 0.1 + angle) * 12;
          ctx.moveTo(i, -radius * 0.5);
          ctx.quadraticCurveTo(i + curveOffset, 0, i, radius * 0.5);
        }
        ctx.stroke();

        // Target Epileptogenic Lesion Marker (Focal Cortical Dysplasia)
        const lesionX = radius * 0.35 * Math.cos(angle * 0.7);
        const lesionY = -radius * 0.25;

        // Bounding Box
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(lesionX - 24, lesionY - 24, 48, 48);
        ctx.setLineDash([]);

        // Target Pulse Dot
        const pulseR = 8 + Math.sin(angle * 5) * 3;
        ctx.beginPath();
        ctx.arc(lesionX, lesionY, pulseR, 0, Math.PI * 2);
        ctx.fillStyle = '#10B981';
        ctx.fill();

        // Text Badge
        ctx.fillStyle = '#10B981';
        ctx.font = 'bold 11px JetBrains Mono, monospace';
        ctx.fillText('FCD IIa [99.8%]', lesionX + 30, lesionY + 4);

      } else if (activeModality === 'pet') {
        // --- PET Hypometabolism Thermal Scan Mode ---
        ctx.fillStyle = 'rgba(11, 27, 61, 0.95)';
        ctx.fill();

        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Hypometabolism Heatmap Gradient
        const targetX = radius * 0.35 * Math.cos(angle * 0.7);
        const targetY = -radius * 0.25;

        const grad = ctx.createRadialGradient(targetX, targetY, 5, targetX, targetY, 80);
        grad.addColorStop(0, 'rgba(239, 68, 68, 0.9)'); // Hot Red
        grad.addColorStop(0.35, 'rgba(245, 158, 11, 0.7)'); // Amber
        grad.addColorStop(0.7, 'rgba(16, 185, 129, 0.3)'); // Green
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(targetX, targetY, 80, 0, Math.PI * 2);
        ctx.fill();

        // Heatmap Label
        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 11px JetBrains Mono, monospace';
        ctx.fillText('FDG PET Hypometabolism', targetX - 60, targetY - 90);

      } else if (activeModality === 'eeg') {
        // --- High-Density EEG Spike Network Mode ---
        ctx.fillStyle = 'rgba(11, 27, 61, 0.95)';
        ctx.fill();

        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Electrode Nodes
        const nodes = [
          { x: -50, y: -40, isSpike: true, label: 'F3' },
          { x: -10, y: -65, isSpike: false, label: 'Fz' },
          { x: 45, y: -45, isSpike: true, label: 'F4' },
          { x: 60, y: 0, isSpike: false, label: 'C4' },
          { x: 30, y: 45, isSpike: false, label: 'P4' },
          { x: -35, y: 35, isSpike: true, label: 'C3' },
        ];

        // Connect Nodes with Signal Lines
        ctx.strokeStyle = 'rgba(0, 163, 181, 0.4)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        nodes.forEach((n, idx) => {
          const next = nodes[(idx + 1) % nodes.length];
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(next.x, next.y);
        });
        ctx.stroke();

        // Render Nodes & Pulsing Spike Ripples
        nodes.forEach((n) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.isSpike ? 7 : 4, 0, Math.PI * 2);
          ctx.fillStyle = n.isSpike ? '#EF4444' : '#00A3B5';
          ctx.fill();

          if (n.isSpike) {
            ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
            ctx.lineWidth = 2;
            const r = 10 + Math.sin(angle * 6) * 5;
            ctx.beginPath();
            ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = '#CBD5E1';
          ctx.font = '10px JetBrains Mono, monospace';
          ctx.fillText(n.label, n.x + 8, n.y + 3);
        });

        ctx.fillStyle = '#EF4444';
        ctx.font = 'bold 11px JetBrains Mono, monospace';
        ctx.fillText('ESI High-Density Spike Network', -85, radius * 0.75);
      }

      // Restore Canvas State Matrix
      ctx.restore();

      // Scanline Graphic
      const scanY = ((Math.sin(angle * 1.5) + 1) / 2) * canvas.height;
      ctx.strokeStyle = 'rgba(0, 163, 181, 0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, scanY);
      ctx.lineTo(canvas.width, scanY);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeModality, isRotating]);

  const handleSelectModality = (mod: ImagingModality) => {
    setActiveModality(mod);
    if (onModalityChange) onModalityChange(mod);
  };

  return (
    <div className="w-full max-w-[500px] mx-auto bg-[#0B1B3D] rounded-3xl p-5 border border-[#1E3A75] shadow-2xl flex flex-col justify-between space-y-4">
      
      {/* Top Visualizer Status Header */}
      <div className="flex items-center justify-between bg-[#11244D] px-4 py-2.5 rounded-2xl border border-[#1E3A75]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse"></span>
          <span className="text-xs font-mono font-semibold text-white tracking-wider uppercase">
            LIVE CO-REGISTRATION
          </span>
        </div>

        <div className="text-xs text-[#00A3B5] font-mono font-bold">
          99.8% PRECISION
        </div>
      </div>

      {/* Main Interactive Canvas Screen */}
      <div className="relative aspect-square w-full bg-[#0B1B3D] rounded-2xl overflow-hidden border border-[#1E3A75] flex items-center justify-center p-2">
        <canvas
          ref={canvasRef}
          width={420}
          height={420}
          className="w-full h-full object-contain cursor-grab active:cursor-grabbing"
        />

        {/* HUD Watermark Overlay */}
        <div className="absolute bottom-3 left-4 text-[10px] font-mono text-[#64748B] space-y-0.5 pointer-events-none">
          <p>MODALITY: {activeModality.toUpperCase()} [HARNESS-COMPLIANT]</p>
          <p>VOXEL: 1.0mm³ ISOTROPIC</p>
        </div>
      </div>

      {/* Modality Selector Bar */}
      <div className="bg-[#11244D] p-1.5 rounded-2xl border border-[#1E3A75] flex items-center justify-between gap-1">
        <button
          onClick={() => handleSelectModality('mri')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeModality === 'mri'
              ? 'bg-[#00A3B5] text-white shadow-sm'
              : 'text-[#94A3B8] hover:text-white hover:bg-[#1E3A75]/50'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          3D MRI
        </button>

        <button
          onClick={() => handleSelectModality('pet')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeModality === 'pet'
              ? 'bg-[#00A3B5] text-white shadow-sm'
              : 'text-[#94A3B8] hover:text-white hover:bg-[#1E3A75]/50'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          PET Heatmap
        </button>

        <button
          onClick={() => handleSelectModality('eeg')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            activeModality === 'eeg'
              ? 'bg-[#00A3B5] text-white shadow-sm'
              : 'text-[#94A3B8] hover:text-white hover:bg-[#1E3A75]/50'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          EEG Spikes
        </button>

        <button
          onClick={() => setIsRotating(!isRotating)}
          className={`p-2 rounded-xl text-xs transition-colors cursor-pointer ${
            isRotating ? 'text-[#10B981] bg-[#10B981]/10' : 'text-[#64748B] hover:text-white'
          }`}
          title="Toggle Rotation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
