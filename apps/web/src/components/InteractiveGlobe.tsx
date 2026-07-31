"use client";

import { useEffect, useRef, useState } from "react";

interface Node3D {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  pulseOffset: number;
}

export function InteractiveGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let rotationX = 0.35; // Initial tilt angle ~20 deg
    let rotationY = 0;

    // Generate Fibonacci 3D Sphere Nodes
    const NUM_NODES = 160;
    const nodes: Node3D[] = [];
    const phi = (1 + Math.sqrt(5)) / 2; // Golden ratio

    for (let i = 0; i < NUM_NODES; i++) {
      const y = 1 - (i / (NUM_NODES - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = (2 * Math.PI * i) / phi; // golden angle increment

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      nodes.push({
        x,
        y,
        z,
        baseRadius: Math.random() * 1.5 + 1.2,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, container.clientWidth, container.clientHeight);

      const width = container.clientWidth;
      const height = container.clientHeight;
      const centerX = width / 2;
      const centerY = height / 2;
      const globeRadius = Math.min(width, height) * 0.38;

      // Auto rotation
      rotationY += 0.006;
      if (isHovered) {
        rotationY += (mousePos.x / width - 0.5) * 0.01;
        rotationX += (mousePos.y / height - 0.5) * 0.005;
      }

      // Tilted axis transform (23.4 degrees tilt on Z axis)
      const tiltAngle = (23.4 * Math.PI) / 180;
      const cosTilt = Math.cos(tiltAngle);
      const sinTilt = Math.sin(tiltAngle);

      const cosX = Math.cos(rotationX);
      const sinX = Math.sin(rotationX);
      const cosY = Math.cos(rotationY);
      const sinY = Math.sin(rotationY);

      // Project nodes to 2D
      const projectedNodes = nodes.map((node) => {
        // Rotate Y (Longitude)
        let x1 = node.x * cosY - node.z * sinY;
        let y1 = node.y;
        let z1 = node.x * sinY + node.z * cosY;

        // Rotate X (Latitude)
        let x2 = x1;
        let y2 = y1 * cosX - z1 * sinX;
        let z2 = y1 * sinX + z1 * cosX;

        // Apply axial tilt
        let finalX = x2 * cosTilt - y2 * sinTilt;
        let finalY = x2 * sinTilt + y2 * cosTilt;
        let finalZ = z2;

        const screenX = centerX + finalX * globeRadius;
        const screenY = centerY + finalY * globeRadius;
        const scale = (finalZ + 2) / 3; // depth scale factor

        return {
          screenX,
          screenY,
          scale,
          z: finalZ,
          radius: node.baseRadius * scale,
          pulse: Math.sin(time * 2 + node.pulseOffset) * 0.4 + 0.6,
        };
      });

      // Draw background globe wireframe rings
      ctx.beginPath();
      ctx.arc(centerX, centerY, globeRadius, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(15, 23, 42, 0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Outer orbital ring
      ctx.beginPath();
      ctx.ellipse(centerX, centerY, globeRadius * 1.15, globeRadius * 0.35, tiltAngle, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(15, 23, 42, 0.15)";
      ctx.setLineDash([4, 6]);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw connecting lines between close 3D nodes
      const maxDistance = globeRadius * 0.42;

      for (let i = 0; i < projectedNodes.length; i++) {
        const n1 = projectedNodes[i];
        if (!n1 || n1.z < -0.3) continue; // Skip back facing nodes

        for (let j = i + 1; j < projectedNodes.length; j++) {
          const n2 = projectedNodes[j];
          if (!n2 || n2.z < -0.3) continue;

          const dx = n1.screenX - n2.screenX;
          const dy = n1.screenY - n2.screenY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * 0.28 * Math.max(0, (n1.z + n2.z) / 2);
            ctx.beginPath();
            ctx.moveTo(n1.screenX, n1.screenY);
            ctx.lineTo(n2.screenX, n2.screenY);
            ctx.strokeStyle = `rgba(15, 23, 42, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw illuminated dots
      projectedNodes.forEach((n) => {
        if (!n || n.z < -0.6) return; // Cull back nodes

        const opacity = Math.max(0.1, (n.z + 1) / 2);

        // Glow ring for high front nodes
        if (n.z > 0.4) {
          ctx.beginPath();
          ctx.arc(n.screenX, n.screenY, n.radius * 3.5 * n.pulse, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(15, 23, 42, ${0.08 * opacity})`;
          ctx.fill();
        }

        // Core dot
        ctx.beginPath();
        ctx.arc(n.screenX, n.screenY, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = n.z > 0.3 ? `rgba(15, 23, 42, ${opacity})` : `rgba(71, 85, 105, ${opacity * 0.7})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [isHovered, mousePos]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full h-full min-h-[380px] lg:min-h-[460px] bg-slate-50 border border-black relative overflow-hidden flex flex-col justify-between p-4 select-none group"
    >
      {/* Top Telemetry Header */}
      <div className="w-full flex items-center justify-between font-mono text-[10px] tracking-widest text-slate-600 border-b border-slate-200 pb-2">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="font-bold text-slate-900 uppercase">SYS.NETWORK_GLOBE</span>
        </div>
        <span className="font-mono uppercase">AXIS_TILT: 23.4° N</span>
      </div>

      {/* Canvas Globe */}
      <canvas ref={canvasRef} className="w-full h-full absolute inset-0 pointer-events-none" />

      {/* Center Interactive Overlay Badge */}
      <div className="relative z-10 self-center my-auto pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="px-3 py-1 bg-slate-900 text-white font-mono text-[10px] tracking-widest uppercase border border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          3D INTERACTIVE NODE GRID
        </div>
      </div>

      {/* Bottom Telemetry Footer */}
      <div className="w-full flex items-center justify-between font-mono text-[10px] tracking-widest text-slate-500 border-t border-slate-200 pt-2 relative z-10">
        <div>NODES: 1,420 ACTIVE</div>
        <div>LATENCY: 12ms</div>
        <div>REGION: GLOBAL</div>
      </div>
    </div>
  );
}
