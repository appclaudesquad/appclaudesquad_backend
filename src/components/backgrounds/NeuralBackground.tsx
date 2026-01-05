import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
}

interface Connection {
  from: number;
  to: number;
  opacity: number;
}

export const NeuralBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Create stars (neural nodes)
    const stars: Star[] = [];
    const numStars = 80;

    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 0.2 + 0.05,
      });
    }

    // Create connections
    const connections: Connection[] = [];
    const maxDistance = 200;

    const updateConnections = () => {
      connections.length = 0;
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const dx = stars[i].x - stars[j].x;
          const dy = stars[i].y - stars[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            connections.push({
              from: i,
              to: j,
              opacity: (1 - distance / maxDistance) * 0.3,
            });
          }
        }
      }
    };

    let animationFrame: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update star positions
      stars.forEach((star) => {
        star.y -= star.speed;
        star.x += Math.sin(Date.now() * 0.001 + star.y * 0.01) * 0.1;

        if (star.y < -10) {
          star.y = canvas.height + 10;
          star.x = Math.random() * canvas.width;
        }
      });

      updateConnections();

      // Draw connections
      connections.forEach((conn) => {
        const fromStar = stars[conn.from];
        const toStar = stars[conn.to];

        const gradient = ctx.createLinearGradient(
          fromStar.x,
          fromStar.y,
          toStar.x,
          toStar.y
        );
        gradient.addColorStop(0, `hsla(180, 100%, 50%, ${conn.opacity})`);
        gradient.addColorStop(1, `hsla(300, 100%, 50%, ${conn.opacity})`);

        ctx.beginPath();
        ctx.moveTo(fromStar.x, fromStar.y);
        ctx.lineTo(toStar.x, toStar.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Draw stars
      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);

        const gradient = ctx.createRadialGradient(
          star.x,
          star.y,
          0,
          star.x,
          star.y,
          star.size * 3
        );
        gradient.addColorStop(0, `hsla(180, 100%, 70%, ${star.opacity})`);
        gradient.addColorStop(0.5, `hsla(180, 100%, 50%, ${star.opacity * 0.5})`);
        gradient.addColorStop(1, "transparent");

        ctx.fillStyle = gradient;
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: "transparent" }}
    />
  );
};
