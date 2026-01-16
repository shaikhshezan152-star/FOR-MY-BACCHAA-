
import React, { useMemo } from 'react';

const FloatingPetals: React.FC = () => {
  const petals = useMemo(() => {
    return Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${5 + Math.random() * 10}s`,
      delay: `${Math.random() * 5}s`,
      size: `${15 + Math.random() * 20}px`,
      opacity: 0.3 + Math.random() * 0.4,
    }));
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="petal"
          style={{
            left: petal.left,
            animationDuration: petal.duration,
            animationDelay: petal.delay,
            opacity: petal.opacity,
            width: petal.size,
            height: petal.size,
            backgroundColor: '#ffb7c5',
            borderRadius: '100% 0 100% 0',
            boxShadow: '0 0 5px rgba(255,183,197,0.5)'
          }}
        />
      ))}
    </div>
  );
};

export default FloatingPetals;
