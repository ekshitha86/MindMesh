import React, { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  color: string;
  pulse: number;
}

interface PulsePacket {
  fromNode: number;
  toNode: number;
  progress: number;
  speed: number;
  color: string;
}

export function AiBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initNodes();
    };

    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener("mousemove", handleMouseMove);

    let nodes: Node[] = [];
    let packets: PulsePacket[] = [];

    const colors = ["#3B82F6", "#06B6D4", "#8B5CF6", "#60A5FA"];

    const initNodes = () => {
      const nodeCount = Math.floor((width * height) / 22000);
      nodes = [];
      packets = [];

      for (let i = 0; i < Math.max(35, nodeCount); i++) {
        const color = colors[Math.floor(Math.random() * colors.length)] ?? "#3B82F6";
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: Math.random() * 2 + 1.5,
          baseRadius: Math.random() * 2 + 1.5,
          color,
          pulse: Math.random() * Math.PI * 2,
        });
      }
    };

    initNodes();

    const spawnPacket = () => {
      if (nodes.length < 2) return;
      const i = Math.floor(Math.random() * nodes.length);
      const nodeI = nodes[i];
      if (!nodeI) return;

      let closestIdx = -1;
      let minDistance = 180;
      for (let j = 0; j < nodes.length; j++) {
        if (i === j) continue;
        const nodeJ = nodes[j];
        if (!nodeJ) continue;

        const dx = nodeI.x - nodeJ.x;
        const dy = nodeI.y - nodeJ.y;
        const dist = Math.hypot(dx, dy);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = j;
        }
      }
      if (closestIdx !== -1) {
        packets.push({
          fromNode: i,
          toNode: closestIdx,
          progress: 0,
          speed: 0.015 + Math.random() * 0.02,
          color: nodeI.color,
        });
      }
    };

    const packetInterval = setInterval(spawnPacket, 600);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      if (mouse.x > 0 && mouse.y > 0) {
        const gradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          250
        );
        gradient.addColorStop(0, "rgba(59, 130, 246, 0.08)");
        gradient.addColorStop(0.5, "rgba(6, 182, 212, 0.03)");
        gradient.addColorStop(1, "transparent");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 250, 0, Math.PI * 2);
        ctx.fill();
      }

      const maxDistance = 160;

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!n) continue;

        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        const dxMouse = n.x - mouse.x;
        const dyMouse = n.y - mouse.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        const isHovered = distMouse < 120;

        n.radius = n.baseRadius + (isHovered ? 2.5 : Math.sin(n.pulse) * 0.8);

        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          if (!n2) continue;

          const dx = n.x - n2.x;
          const dy = n.y - n2.y;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDistance) {
            const alpha = (1 - dist / maxDistance) * (isHovered ? 0.35 : 0.15);
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? "#06B6D4" : n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = isHovered ? 12 : 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      for (let pIdx = packets.length - 1; pIdx >= 0; pIdx--) {
        const p = packets[pIdx];
        if (!p) continue;

        p.progress += p.speed;

        if (p.progress >= 1) {
          packets.splice(pIdx, 1);
          continue;
        }

        const nFrom = nodes[p.fromNode];
        const nTo = nodes[p.toNode];
        if (!nFrom || !nTo) continue;

        const px = nFrom.x + (nTo.x - nFrom.x) * p.progress;
        const py = nFrom.y + (nTo.y - nFrom.y) * p.progress;

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearInterval(packetInterval);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      <canvas ref={canvasRef} className="absolute inset-0 block size-full opacity-60" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
          backgroundSize: "24px 24px",
        }}
      />
    </div>
  );
}
