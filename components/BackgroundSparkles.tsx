"use client";

export default function BackgroundSparkles() {
  return (
    <div className="sparkle-container">
      {[...Array(40)].map((_, i) => (
        <span
          key={i}
          className="bg-sparkle"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
}