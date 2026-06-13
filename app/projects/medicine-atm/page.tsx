import Link from "next/link";
export default function MedicineATMPage() {
  return (
   <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-950 text-white">

      <section className="relative z-10 min-h-screen flex flex-col justify-center items-center text-center px-6">

        <span className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400">
          Healthcare Innovation
        </span>

        <h1 className="mt-8 text-6xl md:text-8xl font-black bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 text-transparent bg-clip-text">
          Smart Medicine Dispensing ATM
        </h1>

        <p className="mt-6 text-2xl text-gray-300">
          Automated Healthcare Access Anytime, Anywhere
        </p>

        <p className="mt-8 max-w-4xl text-gray-400">
          Intelligent medicine dispensing system with digital
          authentication, prescription validation, inventory
          monitoring and automated medicine delivery.
        </p>

      </section>
      {/* Medical Tech Background */}

<div className="fixed inset-0 overflow-hidden pointer-events-none">

  {/* Glow Effects */}
  <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 blur-[140px] rounded-full"></div>

  <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 blur-[140px] rounded-full"></div>

  <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full"></div>



  {/* Sparkles */}
  <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>

  <div className="absolute top-40 right-40 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>

  <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-cyan-300 rounded-full animate-ping"></div>

  <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>

</div>
{/* Medical Tech Background */}

<div className="fixed inset-0 overflow-hidden pointer-events-none">

  {/* Glow Effects */}
  <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 blur-[140px] rounded-full"></div>

  <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 blur-[140px] rounded-full"></div>

  <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full"></div>



  {/* Sparkles */}
  <div className="absolute top-20 left-20 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>

  <div className="absolute top-40 right-40 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>

  <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-cyan-300 rounded-full animate-ping"></div>

  <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-blue-300 rounded-full animate-pulse"></div>

</div>
{/* Floating Medicines */}
<div className="capsule capsule1">💊</div>
<div className="capsule capsule2">💉</div>
<div className="capsule capsule3">🩺</div>
<div className="capsule capsule4">💊</div>
<div className="capsule capsule5">❤️</div>
<div
  className="medicine-float text-5xl"
  style={{
    top: "10%",
    animationDelay: "0s",
  }}
>
  💊
</div>

<div
  className="medicine-float text-6xl"
  style={{
    top: "30%",
    animationDelay: "3s",
  }}
>
  💉
</div>

<div
  className="medicine-float text-5xl"
  style={{
    top: "55%",
    animationDelay: "6s",
  }}
>
  🩺
</div>

<div
  className="medicine-float text-6xl"
  style={{
    top: "75%",
    animationDelay: "9s",
  }}
>
  💊
</div>
<section className="relative z-10 py-10 overflow-hidden">

  <div className="max-w-7xl mx-auto">

    <svg
      viewBox="0 0 1200 200"
      className="w-full h-32"
    >
      <path
        d="
        M0 100
        L150 100
        L180 100
        L220 40
        L260 160
        L300 20
        L340 100
        L500 100
        L540 100
        L580 50
        L620 150
        L660 30
        L700 100
        L1200 100
        "
        fill="none"
        stroke="#00ffff"
        strokeWidth="4"
        className="heartbeat-line"
      />
    </svg>

  </div>

</section>
<div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.05),transparent_70%)]"></div>
<section className="relative z-10 py-24 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
    Problems We Solve
  </h2>

  <div className="grid md:grid-cols-2 gap-8">

    <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-red-400/20 hover:scale-105 transition">
      <h3 className="text-2xl font-bold mb-4 text-red-300">
        ⏳ Long Pharmacy Queues
      </h3>
      <p className="text-gray-300">
        Patients spend valuable time waiting for medicines,
        especially during peak hours.
      </p>
    </div>

    <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-yellow-400/20 hover:scale-105 transition">
      <h3 className="text-2xl font-bold mb-4 text-yellow-300">
        🌍 Limited Rural Access
      </h3>
      <p className="text-gray-300">
        Rural communities often lack easy access to
        pharmacies and healthcare facilities.
      </p>
    </div>

    <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-cyan-400/20 hover:scale-105 transition">
      <h3 className="text-2xl font-bold mb-4 text-cyan-300">
        ⚠ Emergency Medicine Availability
      </h3>
      <p className="text-gray-300">
        Accessing medicines during emergencies can
        be difficult outside pharmacy hours.
      </p>
    </div>

    <div className="bg-white/5 backdrop-blur-lg p-8 rounded-3xl border border-green-400/20 hover:scale-105 transition">
      <h3 className="text-2xl font-bold mb-4 text-green-300">
        📦 Inventory Tracking Issues
      </h3>
      <p className="text-gray-300">
        Manual inventory management can lead to
        stock shortages and errors.
      </p>
    </div>

  </div>

</section>
<section className="mt-16">

<h2 className="text-4xl font-bold text-cyan-300 mb-8">
Medicine ATM Dashboard
</h2>

<div className="grid md:grid-cols-4 gap-6">

<div className="bg-cyan-500/10 border border-cyan-500/20 rounded-3xl p-6 text-center">
<h3 className="text-4xl font-bold text-cyan-300">500+</h3>
<p className="text-gray-400">Medicines Stored</p>
</div>

<div className="bg-green-500/10 border border-green-500/20 rounded-3xl p-6 text-center">
<h3 className="text-4xl font-bold text-green-300">RFID</h3>
<p className="text-gray-400">Authentication</p>
</div>

<div className="bg-yellow-500/10 border border-yellow-500/20 rounded-3xl p-6 text-center">
<h3 className="text-4xl font-bold text-yellow-300">24/7</h3>
<p className="text-gray-400">Availability</p>
</div>

<div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-6 text-center">
<h3 className="text-4xl font-bold text-red-300">AI</h3>
<p className="text-gray-400">Prescription Validation</p>
</div>

</div>

</section>
<section className="mt-12">

<h2 className="text-3xl font-bold text-cyan-300 mb-8">
System Analytics
</h2>

<div className="space-y-6">

<div>
<div className="flex justify-between">
<span>Medicine Stock</span>
<span>88%</span>
</div>
<div className="w-full h-3 bg-gray-700 rounded-full">
<div className="w-[88%] h-3 bg-cyan-400 rounded-full"></div>
</div>
</div>

<div>
<div className="flex justify-between">
<span>Machine Efficiency</span>
<span>96%</span>
</div>
<div className="w-full h-3 bg-gray-700 rounded-full">
<div className="w-[96%] h-3 bg-green-400 rounded-full"></div>
</div>
</div>

<div>
<div className="flex justify-between">
<span>User Satisfaction</span>
<span>90%</span>
</div>
<div className="w-full h-3 bg-gray-700 rounded-full">
<div className="w-[90%] h-3 bg-yellow-400 rounded-full"></div>
</div>
</div>

</div>

</section>
<section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-20 text-blue-400">
    How It Works
  </h2>

  <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-center">

    <div className="bg-white/5 backdrop-blur-lg p-6 rounded-3xl border border-cyan-400/20 w-52">
      👤
      <h3 className="mt-3 font-bold">
        Patient
      </h3>
      <p className="text-sm text-gray-400">
        Visits ATM
      </p>
    </div>

    <div className="text-4xl text-cyan-400">
      →
    </div>

    <div className="bg-white/5 backdrop-blur-lg p-6 rounded-3xl border border-blue-400/20 w-52">
      🔐
      <h3 className="mt-3 font-bold">
        Authentication
      </h3>
      <p className="text-sm text-gray-400">
        QR / RFID Verification
      </p>
    </div>

    <div className="text-4xl text-blue-400">
      →
    </div>

    <div className="bg-white/5 backdrop-blur-lg p-6 rounded-3xl border border-purple-400/20 w-52">
      📄
      <h3 className="mt-3 font-bold">
        Prescription
      </h3>
      <p className="text-sm text-gray-400">
        Validation
      </p>
    </div>

    <div className="text-4xl text-purple-400">
      →
    </div>

    <div className="bg-white/5 backdrop-blur-lg p-6 rounded-3xl border border-green-400/20 w-52">
      💊
      <h3 className="mt-3 font-bold">
        Dispensing
      </h3>
      <p className="text-sm text-gray-400">
        Medicine Delivery
      </p>
    </div>

    <div className="text-4xl text-green-400">
      →
    </div>

    <div className="bg-white/5 backdrop-blur-lg p-6 rounded-3xl border border-yellow-400/20 w-52">
      📦
      <h3 className="mt-3 font-bold">
        Inventory Update
      </h3>
      <p className="text-sm text-gray-400">
        Stock Monitoring
      </p>
    </div>

  </div>

</section>
<section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
    Performance Analysis
  </h2>

  <div className="grid md:grid-cols-4 gap-8">

    <div className="bg-cyan-500/10 p-8 rounded-3xl text-center border border-cyan-400/20">
      <h3 className="text-6xl font-black text-cyan-300">
        &lt;2
      </h3>
      <p>Minutes</p>
    </div>

    <div className="bg-green-500/10 p-8 rounded-3xl text-center border border-green-400/20">
      <h3 className="text-6xl font-black text-green-300">
        99%
      </h3>
      <p>Authentication Accuracy</p>
    </div>

    <div className="bg-yellow-500/10 p-8 rounded-3xl text-center border border-yellow-400/20">
      <h3 className="text-6xl font-black text-yellow-300">
        98%
      </h3>
      <p>Dispensing Accuracy</p>
    </div>

    <div className="bg-purple-500/10 p-8 rounded-3xl text-center border border-purple-400/20">
      <h3 className="text-6xl font-black text-purple-300">
        100%
      </h3>
      <p>Safety Detection</p>
    </div>

  </div>

</section>
<section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-green-400">
    Key Features
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-white/5 p-8 rounded-3xl border border-cyan-400/20">
      💊
      <h3 className="text-2xl font-bold mt-4">
        Automated Dispensing
      </h3>
      <p className="mt-3 text-gray-400">
        Accurate and fast medicine delivery.
      </p>
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-blue-400/20">
      🔐
      <h3 className="text-2xl font-bold mt-4">
        Secure Authentication
      </h3>
      <p className="mt-3 text-gray-400">
        QR, RFID and digital identity verification.
      </p>
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-purple-400/20">
      📡
      <h3 className="text-2xl font-bold mt-4">
        IoT Monitoring
      </h3>
      <p className="mt-3 text-gray-400">
        Real-time medicine stock tracking.
      </p>
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-green-400/20">
      📊
      <h3 className="text-2xl font-bold mt-4">
        Inventory Management
      </h3>
      <p className="mt-3 text-gray-400">
        Automatic stock updates.
      </p>
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-yellow-400/20">
      ⚡
      <h3 className="text-2xl font-bold mt-4">
        24/7 Availability
      </h3>
      <p className="mt-3 text-gray-400">
        Medicines accessible anytime.
      </p>
    </div>

    <div className="bg-white/5 p-8 rounded-3xl border border-pink-400/20">
      🏥
      <h3 className="text-2xl font-bold mt-4">
        Healthcare Integration
      </h3>
      <p className="mt-3 text-gray-400">
        Supports hospitals and clinics.
      </p>
    </div>

  </div>

</section>
<section className="relative z-10 py-24 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
    Technologies Used
  </h2>

  <div className="flex flex-wrap justify-center gap-4">

    {[
      "Arduino",
      "RFID",
      "IoT",
      "Sensors",
      "Embedded Systems",
      "Database",
      "Automation",
      "C Programming",
      "Cloud Monitoring",
      "Electronics",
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
<section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-20 text-purple-400">
    System Architecture
  </h2>

  <div className="flex flex-col items-center gap-4">

    <div className="bg-cyan-500/10 border border-cyan-400/30 p-6 rounded-2xl w-72 text-center">
      👤 Patient
    </div>

    <div className="text-4xl text-cyan-400 animate-pulse">
      ↓
    </div>

    <div className="bg-blue-500/10 border border-blue-400/30 p-6 rounded-2xl w-72 text-center">
      🔐 QR / RFID Authentication
    </div>

    <div className="text-4xl text-blue-400 animate-pulse">
      ↓
    </div>

    <div className="bg-purple-500/10 border border-purple-400/30 p-6 rounded-2xl w-72 text-center">
      📄 Prescription Validation
    </div>

    <div className="text-4xl text-purple-400 animate-pulse">
      ↓
    </div>

    <div className="bg-pink-500/10 border border-pink-400/30 p-6 rounded-2xl w-72 text-center">
      🛡 Safety Check Algorithm
    </div>

    <div className="text-4xl text-pink-400 animate-pulse">
      ↓
    </div>

    <div className="bg-green-500/10 border border-green-400/30 p-6 rounded-2xl w-72 text-center">
      💊 Medicine Database
    </div>

    <div className="text-4xl text-green-400 animate-pulse">
      ↓
    </div>

    <div className="bg-yellow-500/10 border border-yellow-400/30 p-6 rounded-2xl w-72 text-center">
      ⚙ Dispensing Unit
    </div>

    <div className="text-4xl text-yellow-400 animate-pulse">
      ↓
    </div>

    <div className="bg-cyan-500/10 border border-cyan-400/30 p-6 rounded-2xl w-72 text-center">
      📦 Inventory Update
    </div>

  </div>

</section>
<section className="py-32 px-8 max-w-7xl mx-auto">

<h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
Live Monitoring Dashboard
</h2>

<div className="grid md:grid-cols-4 gap-8">

<div className="bg-cyan-500/10 p-8 rounded-3xl text-center border border-cyan-400/20">
<h3 className="text-5xl font-black text-cyan-300">
247
</h3>
<p>Medicines Available</p>
</div>

<div className="bg-green-500/10 p-8 rounded-3xl text-center border border-green-400/20">
<h3 className="text-5xl font-black text-green-300">
98%
</h3>
<p>System Health</p>
</div>

<div className="bg-purple-500/10 p-8 rounded-3xl text-center border border-purple-400/20">
<h3 className="text-5xl font-black text-purple-300">
120
</h3>
<p>Patients Served</p>
</div>

<div className="bg-yellow-500/10 p-8 rounded-3xl text-center border border-yellow-400/20">
<h3 className="text-5xl font-black text-yellow-300">
24/7
</h3>
<p>Availability</p>
</div>

</div>

</section>
<section className="relative z-10 py-32 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 text-cyan-400">
    Future Scope
  </h2>

  <div className="grid md:grid-cols-3 gap-8">

    <div className="bg-white/5 p-8 rounded-3xl">
      🤖 AI Prescription Analysis
    </div>

    <div className="bg-white/5 p-8 rounded-3xl">
      😊 Face Recognition Login
    </div>

    <div className="bg-white/5 p-8 rounded-3xl">
      ☁ Cloud Analytics Dashboard
    </div>

    <div className="bg-white/5 p-8 rounded-3xl">
      📲 Mobile App Integration
    </div>

    <div className="bg-white/5 p-8 rounded-3xl">
      🏥 Hospital Connectivity
    </div>

    <div className="bg-white/5 p-8 rounded-3xl">
      🌡 Smart Temperature Control
    </div>

  </div>

</section>
<section className="relative z-10 py-24 text-center">

  <div className="max-w-5xl mx-auto p-12 rounded-3xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10">

    <h2 className="text-5xl font-black bg-gradient-to-r from-cyan-300 via-blue-300 to-purple-300 text-transparent bg-clip-text">
      Smart Healthcare Automation
    </h2>

    <p className="mt-8 text-xl text-gray-300">
      Smart Medicine Dispensing ATM is designed to
      revolutionize medicine accessibility through
      automation, digital authentication, IoT monitoring
      and intelligent healthcare services.
    </p>

  </div>

</section>
<section className="pb-32 text-center">

 <section className="pb-32 text-center relative z-50">

  <Link
    href="/"
    className="inline-block px-8 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-600 transition"
  >
    ← Back to Portfolio
  </Link>

</section>
</section>
    </main>
  );
}