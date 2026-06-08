import { useEffect, useState } from 'react';

const Confetti = () => {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 40 }).map((_, i) => {
      const isCircle = Math.random() > 0.5;
      const colors = ['#34d399', '#10b981', '#059669', '#fbbf24', '#f87171', '#60a5fa'];
      return {
        id: i,
        x: '50%',
        y: '50%',
        angle: Math.random() * Math.PI * 2,
        velocity: 15 + Math.random() * 25,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 6 + Math.random() * 6,
        isCircle
      };
    });
    
    setParticles(newParticles);

    // Clean up
    const timer = setTimeout(() => setParticles([]), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => {
        const tx = Math.cos(p.angle) * p.velocity * 15;
        const ty = Math.sin(p.angle) * p.velocity * 15;
        
        return (
          <div
            key={p.id}
            className="absolute left-1/2 top-1/2"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              borderRadius: p.isCircle ? '50%' : '2px',
              animation: `confetti 1s ease-out forwards`,
              '--tx': `${tx}px`,
              '--ty': `${ty}px`,
              '--rot': `${p.rotationSpeed * 20}deg`,
            } as React.CSSProperties}
          />
        );
      })}
      <style>{`
        @keyframes confetti {
          0% {
            transform: translate(-50%, -50%) rotate(0deg) scale(1);
            opacity: 1;
          }
          100% {
            transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) rotate(var(--rot)) scale(0.5);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Confetti;
