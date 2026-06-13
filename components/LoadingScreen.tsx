"use client";

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 overflow-hidden bg-gradient-to-br from-black via-blue-950 to-black flex flex-col items-center justify-center">

      {/* Sparkles */}
      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
             left: `${(i * 7) % 100}%`,
             top: `${(i * 13) % 100}%`,       
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>
      

      
      <div className="relative flex items-center justify-center mb-8">

  {/* Outer Ring */}
  <div
    className="w-44 h-44 rounded-full border-4 border-transparent
    border-t-cyan-400 border-r-red-500 animate-spin"
    style={{ animationDuration: "1.5s" }}
  />

  {/* Reverse Ring */}
  <div
    className="absolute w-32 h-32 rounded-full border-4 border-transparent
    border-b-yellow-400 border-l-blue-500"
    style={{
      animation: "spin 1s linear infinite reverse",
    }}
  />

  {/* Center Lightning */}
  <div className="absolute text-6xl animate-pulse">
    ⚡
  </div>

</div>
<div className="absolute w-2 h-2 bg-yellow-400 rounded-full spark1"></div>
<div className="absolute w-2 h-2 bg-cyan-400 rounded-full spark2"></div>
<div className="absolute w-2 h-2 bg-red-400 rounded-full spark3"></div>

      {/* Name */}
      <h1 className="mt-8 text-4xl font-bold bg-gradient-to-r from-red-400 via-yellow-300 to-cyan-400 text-transparent bg-clip-text">
        AAFRIN PORTFOLIO
      </h1>

      <p className="mt-4 text-cyan-300 animate-pulse">
        Initializing Electronics Innovation...
      </p>
    </div>
  );
}