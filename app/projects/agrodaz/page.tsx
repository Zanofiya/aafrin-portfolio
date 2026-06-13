import coverImage from "./agrodaz-cover.png";
export default function AgrodazPage()
 {
  return (
    <main className="min-h-screen bg-black text-white">
        {/* Animated Background */}

<div className="fixed inset-0 overflow-hidden pointer-events-none">

  {/* Ring 1 */}
  <div className="absolute top-20 left-20 w-72 h-72 border border-cyan-400/30 rounded-full animate-spin"></div>

  {/* Ring 2 */}
  <div
    className="absolute bottom-20 right-20 w-96 h-96 border border-green-400/20 rounded-full animate-spin"
    style={{
      animationDuration: "20s",
    }}
  ></div>
  {/* Circuit Lines */}

<div className="absolute top-40 left-0 w-[300px] h-[2px] bg-cyan-400/30"></div>

<div className="absolute top-40 left-[300px] w-[2px] h-[200px] bg-cyan-400/30"></div>

<div className="absolute top-[240px] left-[300px] w-[250px] h-[2px] bg-cyan-400/30"></div>

<div className="absolute top-[240px] left-[550px] w-[2px] h-[150px] bg-cyan-400/30"></div>

<div className="absolute top-[390px] left-[550px] w-[200px] h-[2px] bg-cyan-400/30"></div>

{/* Nodes */}

<div className="absolute top-[235px] left-[295px] w-4 h-4 rounded-full bg-cyan-400 animate-pulse"></div>

<div className="absolute top-[385px] left-[545px] w-4 h-4 rounded-full bg-yellow-400 animate-pulse"></div>

  {/* Ring 3 */}
  <div
    className="absolute top-1/2 left-1/2 w-[500px] h-[500px] border border-yellow-400/10 rounded-full"
    style={{
      transform: "translate(-50%, -50%)",
      animation: "spin 30s linear infinite",
    }}
  ></div>

  {/* Sparkles */}
  <div className="absolute top-10 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>

  <div className="absolute top-40 right-1/3 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>

  <div className="absolute bottom-40 left-1/3 w-2 h-2 bg-green-400 rounded-full animate-ping"></div>

  <div className="absolute bottom-20 right-20 w-2 h-2 bg-cyan-300 rounded-full animate-pulse"></div>

  <div className="absolute top-1/2 left-20 w-2 h-2 bg-yellow-300 rounded-full animate-ping"></div>

</div>

     <section className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">

  

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/70"></div>

  {/* Content */}
  <div className="relative z-10">

    <span className="px-4 py-2 rounded-full bg-green-500/20 text-green-300 border border-green-400">
      Startup Project
    </span>

    <h1 className="mt-8 text-7xl md:text-9xl font-black bg-gradient-to-r from-green-300 via-cyan-300 to-yellow-300 text-transparent bg-clip-text">
      AgroDaz
    </h1>
    {/* Background Image */}
  <img
  src={coverImage.src}
  alt="AgroDaz"
  className="w-full max-w-3xl mx-auto mt-12 rounded-3xl shadow-2xl border border-cyan-500"
/>

    <p className="mt-6 text-2xl text-gray-200">
      The All-in-One Autonomous Farming Assistant
    </p>

    <p className="mt-8 max-w-4xl mx-auto text-gray-400">
      Revolutionizing agriculture through AI, IoT,
      renewable energy, pest detection and
      farmer-to-consumer digital marketplace.
    </p>

  </div>

</section>
<section className="relative z-10 py-24 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-red-400">
    Problems We Solve
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    <div className="
bg-white/5
p-8
rounded-3xl
border
border-cyan-400/20
backdrop-blur-md
transition-all
duration-500
hover:-translate-y-3
hover:shadow-[0_0_40px_rgba(0,255,255,0.5)]
">
      <h3 className="text-2xl font-bold mb-4">
        Climate Change
      </h3>

      <p>
        Rising temperatures and changing weather patterns reduce crop productivity.
      </p>
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-yellow-400/20">
      <h3 className="text-2xl font-bold mb-4">
        Market Access
      </h3>

      <p>
        Farmers struggle to connect directly with buyers.
      </p>
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-cyan-400/20">
      <h3 className="text-2xl font-bold mb-4">
        Energy Dependency
      </h3>

      <p>
        Agricultural systems rely heavily on external electricity.
      </p>
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-green-400/20">
      <h3 className="text-2xl font-bold mb-4">
        Pest Attacks
      </h3>

      <p>
        Crop damage leads to reduced yield and profitability.
      </p>
    </div>

  </div>

</section>
<section className="py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
    Our Solution
  </h2>

  <div className="grid md:grid-cols-5 gap-6">

    <div className="bg-white/5 p-6 rounded-3xl border border-yellow-400/20 text-center">
      <h3 className="text-3xl mb-4">☀</h3>
      <p>Solar Energy</p>
    </div>

    <div className="bg-white/5 p-6 rounded-3xl border border-purple-400/20 text-center">
      <h3 className="text-3xl mb-4">⚡</h3>
      <p>Piezo Energy</p>
    </div>

    <div className="bg-white/5 p-6 rounded-3xl border border-cyan-400/20 text-center">
      <h3 className="text-3xl mb-4">📡</h3>
      <p>IoT Sensors</p>
    </div>

    <div className="bg-white/5 p-6 rounded-3xl border border-green-400/20 text-center">
      <h3 className="text-3xl mb-4">🤖</h3>
      <p>AI Pest Detection</p>
    </div>

    <div className="bg-white/5 p-6 rounded-3xl border border-pink-400/20 text-center">
      <h3 className="text-3xl mb-4">📱</h3>
      <p>Mobile App</p>
    </div>

  </div>

</section>
<section className="py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-green-400">
    Impact & Benefits
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-gradient-to-br from-green-500/10 to-green-700/10 p-10 rounded-3xl border border-green-400/30 text-center">

      <h3 className="text-6xl font-black text-green-300">
        25%
      </h3>

      <p className="mt-4 text-gray-300">
        Increased Crop Yield
      </p>

    </div>

    <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-700/10 p-10 rounded-3xl border border-yellow-400/30 text-center">

      <h3 className="text-6xl font-black text-yellow-300">
        30%
      </h3>

      <p className="mt-4 text-gray-300">
        Reduced Pesticide Usage
      </p>

    </div>

    <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-700/10 p-10 rounded-3xl border border-cyan-400/30 text-center">

      <h3 className="text-6xl font-black text-cyan-300">
        24/7
      </h3>

      <p className="mt-4 text-gray-300">
        Smart Monitoring
      </p>

    </div>

  </div>

</section>
<section className="py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-purple-400">
    Business Model
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

    <div className="bg-white/5 p-8 rounded-3xl border border-purple-400/20">
      💰 Machine Sales
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-cyan-400/20">
      📱 App Subscription
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-yellow-400/20">
      🔧 Maintenance Service
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-green-400/20">
      🤝 Strategic Partnerships
    </div>
    <div className="lightning top-20 left-1/4"></div>

<div className="lightning top-40 right-1/4"></div>

  </div>

</section>
<section className="pb-32 text-center">
<section className="py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-20 text-yellow-400">
    How AgroDaz Works
  </h2>

  <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-center">

    <div className="bg-white/5 p-6 rounded-3xl border border-cyan-400/20 w-52">
      📡
      <h3 className="mt-3 font-bold">Sensors</h3>
      <p className="text-sm text-gray-400">
        Collect farm data
      </p>
    </div>

    <div className="text-4xl text-cyan-400">→</div>

    <div className="bg-white/5 p-6 rounded-3xl border border-green-400/20 w-52">
      🤖
      <h3 className="mt-3 font-bold">AI Analysis</h3>
      <p className="text-sm text-gray-400">
        Detect pests & issues
      </p>
    </div>

    <div className="text-4xl text-green-400">→</div>

    <div className="bg-white/5 p-6 rounded-3xl border border-yellow-400/20 w-52">
      📱
      <h3 className="mt-3 font-bold">Mobile App</h3>
      <p className="text-sm text-gray-400">
        Real-time alerts
      </p>
    </div>

    <div className="text-4xl text-yellow-400">→</div>

    <div className="bg-white/5 p-6 rounded-3xl border border-purple-400/20 w-52">
      🛒
      <h3 className="mt-3 font-bold">Marketplace</h3>
      <p className="text-sm text-gray-400">
        Direct buyer connection
      </p>
    </div>

  </div>

</section>
{/* AgroDaz Dashboard */}

<section className="mt-16">

  <h2 className="text-4xl font-bold text-green-300 mb-8">
    AgroDaz Smart Dashboard
  </h2>

  <div className="grid md:grid-cols-4 gap-6">

    <div className="bg-green-500/10 border border-green-500/20 rounded-3xl p-6 text-center">
      <h3 className="text-4xl font-bold text-green-300">5+</h3>
      <p className="text-gray-400">Integrated Sensors</p>
    </div>

    <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-3xl p-6 text-center">
      <h3 className="text-4xl font-bold text-cyan-300">24/7</h3>
      <p className="text-gray-400">Monitoring</p>
    </div>

    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-3xl p-6 text-center">
      <h3 className="text-4xl font-bold text-yellow-300">AI</h3>
      <p className="text-gray-400">Crop Analysis</p>
    </div>

    <div className="bg-purple-500/10 border border-purple-500/20 rounded-3xl p-6 text-center">
      <h3 className="text-4xl font-bold text-purple-300">Solar</h3>
      <p className="text-gray-400">Renewable Energy</p>
    </div>

  </div>

</section>
<section className="mt-12">

<h2 className="text-3xl font-bold text-green-300 mb-8">
Live Farm Parameters
</h2>

<div className="space-y-6">

<div>
<div className="flex justify-between">
<span>Soil Moisture</span>
<span>85%</span>
</div>
<div className="w-full h-3 bg-gray-700 rounded-full">
<div className="w-[85%] h-3 bg-green-400 rounded-full"></div>
</div>
</div>

<div>
<div className="flex justify-between">
<span>Water Level</span>
<span>70%</span>
</div>
<div className="w-full h-3 bg-gray-700 rounded-full">
<div className="w-[70%] h-3 bg-cyan-400 rounded-full"></div>
</div>
</div>

<div>
<div className="flex justify-between">
<span>Crop Health</span>
<span>92%</span>
</div>
<div className="w-full h-3 bg-gray-700 rounded-full">
<div className="w-[92%] h-3 bg-yellow-400 rounded-full"></div>
</div>
</div>

</div>

</section>
<section className="py-24 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
    Technologies Used
  </h2>

  <div className="flex flex-wrap justify-center gap-4">

    {[
      "Arduino",
      "IoT",
      "Sensors",
      "AI",
      "Machine Learning",
      "Solar Energy",
      "Piezoelectric",
      "Mobile App",
      "Cloud",
      "Automation",
    ].map((tech) => (
      <div
        key={tech}
        className="px-6 py-3 rounded-full bg-cyan-500/10 border border-cyan-400/30"
      >
        {tech}
      </div>
    ))}

  </div>

</section>
<section className="py-24 text-center">

  <h2 className="text-5xl font-bold text-yellow-400 mb-8">
    Project Achievement
  </h2>

  <div className="max-w-4xl mx-auto bg-gradient-to-r from-green-500/10 via-cyan-500/10 to-yellow-500/10 border border-cyan-400/20 rounded-3xl p-10">

    <h3 className="text-3xl font-bold">
      🌱 Innovative Smart Agriculture Solution
    </h3>

    <p className="mt-6 text-gray-300">
      AgroDaz combines renewable energy, AI,
      IoT, automation and digital marketplace
      services into one integrated farming platform.
    </p>

  </div>

</section>
  <a
    href="/"
    className="px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition"
  >
    ← Back to Portfolio
  </a>

</section>

    </main>
  );
}