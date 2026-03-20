import React from 'react';

export default function Particles() {
  // Generate random particles
  const particles = Array.from({ length: 20 }).map((_, i) => {
    const size = Math.random() * 6 + 2;
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const animationDuration = Math.random() * 10 + 10;
    const animationDelay = Math.random() * 5;

    return (
      <div
        key={i}
        className="particle"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}%`,
          top: `${top}%`,
          animationDuration: `${animationDuration}s`,
          animationDelay: `-${animationDelay}s`,
        }}
      />
    );
  });

  return (
    <div className="particles-container">
      {particles}
      <div className="gradient-orb orb-1" />
      <div className="gradient-orb orb-2" />
    </div>
  );
}
