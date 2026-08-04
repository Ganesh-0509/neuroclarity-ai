import React, { useState, useEffect, useRef } from 'react';
import { Layers, Activity, Zap, RotateCcw, ShieldCheck, Maximize2 } from 'lucide-react';
import { ImagingModality } from '../../types';

interface BrainVisualizerProps {
  onModalityChange?: (modality: ImagingModality) => void;
}

export const BrainVisualizer: React.FC<BrainVisualizerProps> = ({ onModalityChange }) => {
  const [activeModality, setActiveModality] = useState<ImagingModality>('mri');
  const [isRotating, setIsRotating] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Handle Canvas Rendering for Brain Scan Simulation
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
      const radius = Math.min(centerX, centerY) * 0.7;

      if (isRotating) {
        angle += 0.01;
      }

      // Draw Grid / Scanning Coordinates
      ctx.strokeStyle = 'rgba(0, 163, 181, 0.1)';
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 40) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }

      // Draw Brain Hemisphere Contour
      ctx.save();
      ctx.translate(centerX, centerY);

      // Brain Outer Envelope
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 2; a += 0.05) {
        const rOffset = Math.sin(a * 4 + angle) * 12 + Math.cos(a * 7) * 8;
        const r = radius + rOffset;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * (r * 0.85);
        if (a === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      if (activeModality === 'mri') {
        ctx.strokeStyle = '#00A3B5';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = 'rgba(11, 27, 61, 0.9)';
        ctx.fill();

        // Internal Cortical Gyri Lines
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(0, 163, 181, 0.4)';
        ctx.lineWidth = 1.5;
        for (let i = -radius * 0.6; i < radius * 0.6; i += 18) {
          ctx.moveTo(i, -radius * 0.5 + Math.sin(i * 0.1 + angle) * 10);
          ctx.quadraticCurveTo(i + 15, Math.cos(i * 0.05) * 40, i, radius * 0.5);
        }
        ctx.stroke();

        // Target Lesion Marker (Focal Cortical Dysplasia)
        const lesionX = radius * 0.35 * Math.cos(angle * 0.8);
        const lesionY = -radius * 0.25;

        // Bounding Box
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 4]);
        ctx.strokeRect(lesionX - 22, lesionY - 22, 44, 44);
        ctx.setLineDash([]);

        // Pulsing Target Dot
        ctx.beginPath();
        ctx.arc(lesionX, lesionY, 8 + Math.sin(angle * 4) * 3, 0, Math.PI * 2);
        ctx.fillStyle = '#10B981';
        ctx.fill();

        // Label
        ctx.fillStyle = '#10B981';
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.fillText('FCD IIa [99.8%]', lesionX + 28, lesionY + 4);
      } else if (activeModality === 'pet') {
        // PET Scan Heatmap Mode
        ctx.fillStyle = 'rgba(11, 27, 61, 0.95)';
        ctx.fill();

        ctx.strokeStyle = '#00A3B5';
        ctx.lineWidth = 1;
        ctx.stroke();

        // PET Heatmap Gradient Overlays
        const gradient = ctx.createRadialGradient(
          radius * 0.35 * Math.cos(angle * 0.8),
          -radius * 0.25,
          5,
          radius * 0.35 * Math.cos(angle * 0.8),
          -radius * 0.25,
          75
        );
        gradient.addColorStop(0, 'rgba(239, 68, 68, 0.9)'); // Hot Red
        gradient.addColorStop(0.4, 'rgba(245, 158, 11, 0.6)'); // Yellow
        gradient.addColorStop(0.8, 'rgba(16, 185, 129, 0.2)'); // Green
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(radius * 0.35 * Math.cos(angle * 0.8), -radius * 0.25, 75, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#EF4444';
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.fillText('PET Hypometabolism Zone', radius * 0.35 * Math.cos(angle * 0.8) - 60, -radius * 0.25 - 80);
      } else if (activeModality === 'eeg') {
        // EEG Spike Density Signal Mode
        ctx.fillStyle = 'rgba(11, 27, 61, 0.95)';
        ctx.fill();

        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1;
        ctx.stroke();

        // EEG Electrodes & Spike Network Nodes
        const nodes = [
          { x: -60, y: -40, spike: true },
          { x: -20, y: -70, spike: false },
          { x: 30, y: -50, spike: true },
          { x: 70, y: -10, spike: false },
          { x: 40, y: 50, spike: false },
          { x: -30, y: 40, spike: true },
        ];

        // Draw Inter-electrode Signal Lines
        ctx.strokeStyle = 'rgba(0, 163, 181, 0.3)';
        ctx.beginPath();
        nodes.forEach((n, idx) => {
          const next = nodes[(idx + 1) % nodes.length];
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(next.x, next.y);
        });
        ctx.stroke();

        // Draw Nodes
        nodes.forEach((n) => {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.spike ? 7 : 4, 0, Math.PI * 2);
          ctx.fillStyle = n.spike ? '#F59E0B' : '#00A3B5';
          ctx.fill();

          if (n.spike) {
            ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
            ctx.lineWidth = 2;
            ctx.strokeRect(n.x - 12, n.y - 12, 24, 24);
          }
        });

        ctx.fillStyle = '#F59E0B';
        ctx.font = '11px JetBrains Mono, monospace';
        ctx.fillText('ESI High-Density Spike Network', -80, radius * 0.75);
      }

      ctx.restore();

      // Scanline Effect
      const scanY = (Math.sin(angle * 2) * 0.5 + 0.5) * canvas.height;
      ctx.strokeStyle = 'rgba(0, 163, 181, 0.3)';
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

  const handleSelectModality = (modality: ImagingModality) => {
    setActiveModality(modality);
    if (onModalityChange) onModalityChange(modality);
  };

  return (
    <div className="relative w-full aspect-square max-w-[520px] mx-auto bg-[#0B1B3D] rounded-3xl p-5 border border-[#1E3A75] shadow-2xl overflow-hidden flex flex-col justify-between group">
      
      {/* Top Visualizer Status Header */}
      <div className="flex items-center justify-between z-10 bg-[#11244D]/80 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-[#1E3A75]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse"></span>
          <span className="text-xs font-mono font-semibold text-white tracking-wider uppercase">
            LIVE CO-REGISTRATION
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#94A3B8] font-mono">
          <span>FPS: 60</span>
          <span>•</span>
          <span className="text-[#00A3B5]">99.8% PRECISION</span>
        </div>
      </div>

      {/* Main Interactive Canvas Screen */}
      <div className="relative flex-1 my-3 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={440}
          height={380}
          className="w-full h-full object-contain cursor-grab active:cursor-grabbing"
        />

        {/* HUD Watermark Overlay */}
        <div className="absolute bottom-3 left-4 text-[10px] font-mono text-[#64748B] space-y-0.5 pointer-events-none">
          <p>MODALITY: {activeModality.toUpperCase()} [HARNESS-COMPLIANT]</p>
          <p>VOXEL RES: 1.0mm³ ISOTROPIC</p>
          <p>COORDINATES: MNI152 [x: -24, y: +12, z: +48]</p>
        </div>
      </div>

      {/* Modality Selector Bar */}
      <div className="z-10 bg-[#11244D] p-1.5 rounded-2xl border border-[#1E3A75] flex items-center justify-between gap-1">
        <button
          onClick={() => handleSelectModality('mri')}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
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
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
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
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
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
          className={`p-2 rounded-xl text-xs transition-colors ${
            isRotating ? 'text-[#10B981] bg-[#10B981]/10' : 'text-[#64748B] hover:text-white'
          }`}
          title="Toggle Auto Rotation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
