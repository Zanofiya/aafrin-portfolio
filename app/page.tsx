
"use client";
import SparkleCursor from "../components/SparkleCursor";
import BackgroundSparkles from "../components/BackgroundSparkles";
import {
  FaMicrochip,
  FaRobot,
  FaBrain,
  FaWifi,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaFilePdf
} from "react-icons/fa";
import { useState, useEffect } from "react";
import LoadingScreen from "../components/LoadingScreen";

export default function Home() {

  const [loading, setLoading] = useState(true);


  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  if (loading) {
    return <LoadingScreen />;
  }
 
  return (
   <main
  className="relative overflow-hidden text-white min-h-screen"
  style={{
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.65)), url('/mother.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundAttachment: "fixed",
  }}
>
   <SparkleCursor />
   <BackgroundSparkles />
  <FaMicrochip className="hidden md:block absolute top-32 left-20 text-cyan-400 text-5xl animate-bounce opacity-40" />

<FaBrain className="hidden md:block absolute top-40 right-24 text-purple-400 text-5xl animate-pulse opacity-40" />

<FaRobot className="hidden md:block absolute bottom-40 left-32 text-red-400 text-5xl animate-bounce opacity-40" />

<FaWifi className="hidden md:block absolute bottom-32 right-32 text-yellow-400 text-5xl animate-pulse opacity-40" />
  <div className="glitter-bg">
  <span style={{ top: "10%", left: "20%" }}></span>
  <span style={{ top: "30%", left: "70%" }}></span>
  <span style={{ top: "50%", left: "40%" }}></span>
  <span style={{ top: "80%", left: "60%" }}></span>
  <span style={{ top: "20%", left: "90%" }}></span>
  <span style={{ top: "70%", left: "15%" }}></span>
  <span style={{ top: "40%", left: "85%" }}></span>
  <span style={{ top: "90%", left: "35%" }}></span>
</div>
      {/* Hardware Circuit Background */}
<div className="absolute inset-0 opacity-20 pointer-events-none">
  <div className="absolute left-0 top-0 w-1/2 h-full">
    <svg width="100%" height="100%">
      <line x1="50" y1="50" x2="250" y2="50" stroke="#FFD700" strokeWidth="2"/>
      <line x1="250" y1="50" x2="250" y2="250" stroke="#e5ff00" strokeWidth="2"/>
      <line x1="250" y1="250" x2="500" y2="250" stroke="#FFD700" strokeWidth="2"/>

      <circle cx="250" cy="50" r="6" fill="#FFD700"/>
      <circle cx="250" cy="250" r="6" fill="#FFD700"/>
      <circle cx="500" cy="250" r="6" fill="#FFD700"/>
    </svg>
  </div>
</div>
{/* Software Side */}
<div className="absolute right-0 top-0 w-1/2 h-full overflow-hidden opacity-20 pointer-events-none">

  <div className="absolute top-20 right-10 text-green-400 text-sm animate-pulse">
    AI • Java • VLSI  • Embedded
  </div>

  <div className="absolute top-40 right-20 text-cyan-400 text-xs">
    1010101010101010
  </div>

  <div className="absolute top-80 right-16 text-purple-400 text-xs">
    {'{ code innovation }'}
  </div>

</div>

      {/* Navbar */}
  {/* Navbar */}
{/* Professional Navbar */}
<nav className="fixed top-0 left-0 w-full z-50">

  <div className="
    backdrop-blur-2xl
    bg-black/30
    border-b border-cyan-500/20
    shadow-[0_0_40px_rgba(0,255,255,0.15)]
  ">

    <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

      {/* Logo */}
      <div>
        <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-300 via-purple-400 to-yellow-300 text-transparent bg-clip-text">
          AAFRIN
        </h1>

    <p className="text-xs bg-gradient-to-r from-cyan-300 via-purple-300 to-yellow-300 text-transparent bg-clip-text font-medium">
  ECE Engineer • VLSI • Embedded Systems • AI • Frontend Developer
</p>
      </div>

      {/* Menu */}
      <div className="hidden md:flex items-center gap-8 font-medium">

        <a href="#about" className="hover:text-cyan-300 transition">
          About
        </a>

        <a href="#skills" className="hover:text-yellow-300 transition">
          Skills
        </a>

        <a href="#projects" className="hover:text-green-300 transition">
          Projects
        </a>

        <a href="#internship" className="hover:text-blue-300 transition">
          Internship
        </a>

        <a href="#achievements" className="hover:text-pink-300 transition">
          Achievements
        </a>

        <a href="#future-vision" className="hover:text-purple-300 transition">
          Vision
        </a>

        <a href="#contact" className="hover:text-red-300 transition">
          Contact
        </a>

      </div>

    </div>

  </div>

</nav>


      {/* Hero Section */}
<section className="min-h-screen flex flex-col justify-center items-center text-center relative overflow-hidden pt-24">
  {/* Animated Glow */}
  <div className="absolute w-[600px] h-[600px] bg-cyan-500/20 blur-[150px] rounded-full animate-pulse"></div>

  <div className="absolute top-20 left-20 w-40 h-40 bg-yellow-400/10 blur-[100px] rounded-full"></div>

  <div className="absolute bottom-20 right-20 w-52 h-52 bg-red-500/10 blur-[120px] rounded-full"></div>

  {/* Profile */}
  <div className="relative group mt-12">

    <div className="absolute -inset-3 rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-yellow-400 blur-xl opacity-70 animate-pulse"></div>

    <img
  src="/profile.jpg"
  alt="Aafrin"
  className="relative mt-10 w-64 h-64 rounded-full border-4 border-cyan-400 shadow-[0_0_60px_rgba(0,255,255,0.7)] object-cover transition duration-500 group-hover:scale-105"
/>
  </div>

  {/* Name */}
  <h1 className="mt-8 text-5xl md:text-7xl font-bold bg-gradient-to-r from-cyan-300 via-yellow-300 to-red-400 bg-clip-text text-transparent">
  Aafrin Zanofiya Fathima M
</h1>
  {/* Typing Text */}
  <h2 className="mt-4 text-2xl md:text-4xl font-semibold text-cyan-200">
    Electronics & Communication Engineer
  </h2>

  <p className="mt-4 text-lg text-gray-300 max-w-3xl">
    VLSI • Embedded Systems • IoT • Artificial Intelligence • Smart Automation
  </p>

  {/* Stats Cards */}
  <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">

    <div className="backdrop-blur-md bg-white/5 border border-cyan-400/30 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
      <h3 className="text-4xl font-bold text-cyan-300">35+</h3>
      <p>Certificates</p>
    </div>

    <div className="backdrop-blur-md bg-white/5 border border-yellow-400/30 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
      <h3 className="text-4xl font-bold text-yellow-300">3</h3>
      <p>Projects</p>
    </div>

    <div className="backdrop-blur-md bg-white/5 border border-red-400/30 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
      <h3 className="text-4xl font-bold text-red-300">VLSI</h3>
      <p>Honors</p>
    </div>

    <div className="backdrop-blur-md bg-white/5 border border-purple-400/30 p-6 rounded-2xl shadow-lg hover:scale-105 transition">
      <h3 className="text-4xl font-bold text-purple-300">AI</h3>
      <p>Enthusiast</p>
    </div>

  </div>

  {/* Buttons */}
  <div className="flex gap-5 mt-12">
<div className="flex gap-6 mt-8 text-3xl">

  <a
    href="https://www.linkedin.com/in/aafrin-zanofiya-fathima-m-4265b0348"
    target="_blank"
  >
    <FaLinkedin />
  </a>

  <a
    href="https://github.com/Zanofiya"
    target="_blank"
  >
    <FaGithub />
  </a>

  <a href="mailto:aafrinfathima66@gmail.com">
    <FaEnvelope />
  </a>

  <a href="/resume.pdf" download>
    <FaFilePdf />
  </a>

</div>
    <a
      href="#projects"
      className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-500 font-bold shadow-lg hover:scale-105 transition"
    >
      Explore Projects
    </a>

    <a
      href="/resume.pdf"
      download
      className="px-8 py-4 rounded-xl border border-cyan-400 backdrop-blur-md hover:bg-cyan-500/20 transition"
    >
      Download Resume
    </a>

  </div>

</section>
      {/* About */}
      <section id="about" className="py-24 px-8 max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-yellow-300 via-cyan-300 to-purple-400 text-transparent bg-clip-text">
  About Me
</h2>

        <p className="text-gray-200 leading-8 text-lg">
  I am Aafrin Zanofiya Fathima M, an Electronics and Communication
  Engineering student with Honors in VLSI. I am passionate about
  integrating electronics and software technologies to build innovative
  solutions for real-world challenges.

  My interests include VLSI Design, Embedded Systems, Internet of
  Things (IoT), Artificial Intelligence, Automation, PCB Design,
  Software Development, and Smart Technologies.

  Through academic projects and technical learning experiences,
  I have developed practical knowledge in programming, circuit
  design, sensor integration, microcontrollers, and intelligent
  system development.

  My goal is to contribute to advanced technologies in the fields
  of semiconductor design, embedded applications, AI-powered systems,
  and next-generation smart devices while continuously enhancing
  my technical expertise and professional skills.
</p>
      </section>
      <section id="education" className="py-24 px-8 max-w-6xl mx-auto">

<h2 className="text-5xl font-bold mb-10 bg-gradient-to-r from-cyan-300 via-purple-400 to-yellow-300 text-transparent bg-clip-text">
Education
</h2>

<div className="bg-white/5 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8">

<h3 className="text-3xl font-bold text-cyan-300">
RMK College of Engineering and Technology
</h3>

<p className="mt-4 text-gray-300">
B.E Electronics and Communication Engineering
</p>

<p className="text-yellow-300">
Honors in VLSI
</p>

<p className="text-gray-400">
2023 – 2027
</p>

</div>

</section>

      {/* Skills */}
   <section id="skills" className="relative py-28 px-8 max-w-7xl mx-auto overflow-hidden">

  {/* BACKGROUND PARTICLES */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="particle p1"></div>
    <div className="particle p2"></div>
    <div className="particle p3"></div>
    <div className="particle p4"></div>
    <div className="particle p5"></div>
    <div className="particle p6"></div>
  </div>

  <h2 className="relative text-5xl font-bold mb-16 text-center bg-gradient-to-r from-cyan-300 via-violet-400 to-yellow-300 text-transparent bg-clip-text">
    Engineering Skill Matrix
  </h2>

  <div className="relative space-y-10">

    {/* Programming */}
    <div className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-10">
      <h3 className="text-2xl font-bold text-cyan-300 mb-6">
        ⚙️ Programming & Software
      </h3>

      <div className="flex flex-wrap gap-4">
        {[
          "C",
          "C++",
          "Java",
          "HTML",
          "CSS",
          "JavaScript",
          "React.js",
          "Git",
          "GitHub"
        ].map(skill => (
          <div key={skill} className="skill-chip-cyan">
            {skill}
          </div>
        ))}
      </div>
    </div>

    {/* Embedded & VLSI */}
    <div className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-violet-500/20 rounded-3xl p-10">
      <h3 className="text-2xl font-bold text-violet-300 mb-6">
        🔌 Embedded Systems & VLSI
      </h3>

      <div className="flex flex-wrap gap-4">
        {[
          "Embedded Systems",
          "Arduino",
          "RFID Systems",
          "Microcontrollers",
          "VLSI Design",
          "Verilog",
          "Digital Electronics",
          "PCB Design"
        ].map(skill => (
          <div key={skill} className="skill-chip-violet">
            {skill}
          </div>
        ))}
      </div>
    </div>

    {/* IoT & Smart Systems */}
    <div className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-10">
      <h3 className="text-2xl font-bold text-yellow-300 mb-6">
        🌐 IoT & Smart Automation
      </h3>

      <div className="flex flex-wrap gap-4">
        {[
          "IoT Systems",
          "Sensor Integration",
          "Smart Agriculture",
          "Automation Systems",
          "Renewable Energy Systems",
          "Footstep Power Generation",
          "Smart Medicine ATM"
        ].map(skill => (
          <div key={skill} className="skill-chip-yellow">
            {skill}
          </div>
        ))}
      </div>
    </div>

    {/* AI & Research */}
    <div className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-green-500/20 rounded-3xl p-10">
      <h3 className="text-2xl font-bold text-green-300 mb-6">
        🤖 AI, Research & Emerging Technologies
      </h3>

      <div className="flex flex-wrap gap-4">
        {[
          "Artificial Intelligence",
          "Machine Learning",
          "E-Tongue Technology",
          "Pattern Recognition",
          "Data Analysis",
          "Smart Sensing",
          "Innovation & Research"
        ].map(skill => (
          <div key={skill} className="skill-chip-green">
            {skill}
          </div>
        ))}
      </div>
    </div>

  </div>

</section>
{/*certificates*/}
      
<section id="certificates" className="py-24 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold mb-10 text-yellow-400">
    Certifications
  </h2>

 <div className="mt-14 text-center">

  {/* Quote */}
  <p className="text-gray-400 italic mb-6 text-lg">
    “Every certificate is a spark of effort, discipline, and growth.”
  </p>

  {/* Vault Box */}
  <a
    href="/certificates.pdf"
    target="_blank"
    className="relative inline-flex items-center justify-center gap-4
    px-14 py-8 rounded-3xl
    bg-[#120a1f] border border-violet-400/40
    text-white font-bold text-xl
    shadow-[0_0_60px_rgba(168,85,247,0.25)]
    hover:scale-105 transition duration-300 overflow-hidden"
  >

    {/* Background glow */}
    <span className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-fuchsia-500/10 to-cyan-500/10 animate-pulse"></span>

    {/* Sparkles layer */}
    <span className="absolute inset-0 sparkle"></span>

    {/* Text */}
    <span className="relative z-10 text-2xl">
      ✨ Open Achievement Vault
    </span>

    {/* Badge */}
    <span className="relative z-10 bg-violet-500/20 border border-violet-300/40 px-4 py-1 rounded-full text-sm">
      35+ Certificates
    </span>

  </a>
</div>
</section>
{/* ACHIEVEMENTS */}
<section id="achievements" className="py-24 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-yellow-300 via-cyan-300 to-purple-400 text-transparent bg-clip-text">
    Achievements, Awards & Leadership
  </h2>

  <p className="text-center text-gray-400 mb-16">
    Innovation • Research • Hackathons • Entrepreneurship • Technical Excellence
  </p>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

    {/* National Science Day */}
    <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 backdrop-blur-xl border border-yellow-400/20 rounded-3xl p-8 hover:scale-105 transition">
      <div className="text-5xl mb-4">🥇</div>
      <h3 className="text-2xl font-bold text-yellow-300">
        National Science Day
      </h3>
      <p className="text-gray-300 mt-3">
        Secured <span className="font-bold text-yellow-300">1st Prize</span>
        during First Year for outstanding project presentation and innovation.
      </p>
    </div>

    {/* Kurukshetra */}
    <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-xl border border-cyan-400/20 rounded-3xl p-8 hover:scale-105 transition">
      <div className="text-5xl mb-4">🏆</div>
      <h3 className="text-2xl font-bold text-cyan-300">
        Kurukshetra Winner
      </h3>
      <p className="text-gray-300 mt-3">
        Won <span className="font-bold text-cyan-300">2nd Prize & Cash Award</span>
        for presenting AgroDaz Smart Agriculture Innovation.
      </p>
    </div>

    {/* SIH */}
    <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-xl border border-green-400/20 rounded-3xl p-8 hover:scale-105 transition">
      <div className="text-5xl mb-4">🚀</div>
      <h3 className="text-2xl font-bold text-green-300">
        Smart India Hackathon
      </h3>
      <p className="text-gray-300 mt-3">
        Successfully selected in the Internal Hackathon round with innovative problem-solving approach.
      </p>
    </div>

    {/* Samsung */}
    <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-purple-400/20 rounded-3xl p-8 hover:scale-105 transition">
      <div className="text-5xl mb-4">🎓</div>
      <h3 className="text-2xl font-bold text-purple-300">
        Samsung Innovation Fellowship
      </h3>
      <p className="text-gray-300 mt-3">
        Selected Samsung Fellowship Scholar focusing on emerging technologies and innovation.
      </p>
    </div>

    {/* IIIT */}
    <div className="bg-gradient-to-br from-pink-500/10 to-red-500/10 backdrop-blur-xl border border-pink-400/20 rounded-3xl p-8 hover:scale-105 transition">
      <div className="text-5xl mb-4">🌟</div>
      <h3 className="text-2xl font-bold text-pink-300">
        IIIT Madras E-Summit
      </h3>
      <p className="text-gray-300 mt-3">
        Participated in Entrepreneurship Summit, exploring startup ecosystems and innovation culture.
      </p>
    </div>

    {/* Technical Events */}
    <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 backdrop-blur-xl border border-orange-400/20 rounded-3xl p-8 hover:scale-105 transition">
      <div className="text-5xl mb-4">💡</div>
      <h3 className="text-2xl font-bold text-orange-300">
        Technical Events
      </h3>
      <p className="text-gray-300 mt-3">
        Participated in multiple National-Level Hackathons, Symposiums, Project Expos, E-Summits and Innovation Challenges.
      </p>
    </div>

  </div>

  {/* Stats Row */}
  <div className="grid md:grid-cols-4 gap-6 mt-16">

    <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 text-center">
      <h3 className="text-4xl font-bold text-yellow-300">15+</h3>
      <p className="text-gray-300">Competitions</p>
    </div>

    <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-6 text-center">
      <h3 className="text-4xl font-bold text-cyan-300">35+</h3>
      <p className="text-gray-300">Certificates</p>
    </div>

    <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-6 text-center">
      <h3 className="text-4xl font-bold text-green-300">4</h3>
      <p className="text-gray-300">Major Projects</p>
    </div>

    <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-6 text-center">
      <h3 className="text-4xl font-bold text-purple-300">3</h3>
      <p className="text-gray-300">Internships</p>
    </div>

  </div>

</section>
{/* ENGINEERING DASHBOARD */}
<section className="py-24 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-300 via-purple-400 to-yellow-300 text-transparent bg-clip-text">
    Engineering Dashboard
  </h2>

  <div className="grid md:grid-cols-4 gap-8">

    <div className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-8 text-center">
      <h3 className="text-5xl font-bold text-cyan-300">4+</h3>
      <p className="mt-3 text-gray-400">Major Projects</p>
    </div>

    <div className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-yellow-500/20 rounded-3xl p-8 text-center">
      <h3 className="text-5xl font-bold text-yellow-300">35+</h3>
      <p className="mt-3 text-gray-400">Certificates</p>
    </div>

    <div className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-purple-500/20 rounded-3xl p-8 text-center">
      <h3 className="text-5xl font-bold text-purple-300">4</h3>
      <p className="mt-3 text-gray-400">Domains</p>
    </div>

    <div className="bg-[#0a0f1c]/80 backdrop-blur-xl border border-green-500/20 rounded-3xl p-8 text-center">
      <h3 className="text-5xl font-bold text-green-300">100+</h3>
      <p className="mt-3 text-gray-400">Learning Hours</p>
    </div>

  </div>

  <div className="mt-16 bg-[#0a0f1c]/80 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-10">

    <h3 className="text-3xl font-bold text-cyan-300 mb-8">
      Technical Focus Areas
    </h3>

    <div className="space-y-6">

      <div>
        <div className="flex justify-between">
          <span>Embedded Systems</span>
          <span>90%</span>
        </div>
        <div className="w-full h-3 bg-gray-700 rounded-full mt-2">
          <div className="w-[90%] h-3 bg-cyan-400 rounded-full"></div>
        </div>
      </div>

      <div>
        <div className="flex justify-between">
          <span>IoT & Automation</span>
          <span>85%</span>
        </div>
        <div className="w-full h-3 bg-gray-700 rounded-full mt-2">
          <div className="w-[85%] h-3 bg-yellow-400 rounded-full"></div>
        </div>
      </div>

      <div>
        <div className="flex justify-between">
          <span>VLSI Design</span>
          <span>80%</span>
        </div>
        <div className="w-full h-3 bg-gray-700 rounded-full mt-2">
          <div className="w-[80%] h-3 bg-purple-400 rounded-full"></div>
        </div>
      </div>

      <div>
        <div className="flex justify-between">
          <span>Artificial Intelligence</span>
          <span>75%</span>
        </div>
        <div className="w-full h-3 bg-gray-700 rounded-full mt-2">
          <div className="w-[75%] h-3 bg-green-400 rounded-full"></div>
        </div>
      </div>

    </div>

  </div>

</section>

<section id="internship" className="py-24 px-6 max-w-5xl mx-auto">

  {/* Heading */}
  <h2 className="text-4xl font-bold text-center mb-12 text-white">
    Internship Experience
  </h2>

  {/* Cards */}
  <div className="space-y-10">

    {/* Allen Infrastructure */}
    <a
      href="/certificates/allen-internship.png"
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div className="border border-gray-700 rounded-xl p-8 bg-gray-900 hover:bg-gray-800 transition">

        <div className="flex items-center gap-4 mb-4">
          <span className="text-3xl">📡</span>
          <h3 className="text-xl font-semibold text-white">
            Allen Infrastructure
          </h3>
        </div>

        <p className="text-gray-300">
          <span className="font-medium text-yellow-300">
            Telecommunication & Its Working
          </span>
        </p>

        <p className="text-gray-400 mt-1">
          26 May 2025 – 30 June 2025
        </p>

        <ul className="mt-4 list-disc list-inside text-gray-300 space-y-1">
          <li>Telecom Tower Installation</li>
          <li>Communication Network Infrastructure</li>
          <li>Wireless Communication Systems</li>
          <li>Telecom Operations Exposure</li>
          <li>Field-Level Industry Training</li>
        </ul>

        <p className="mt-5 text-blue-400 font-medium">
          View Certificate →
        </p>

      </div>
    </a>

    {/* BSNL */}
    <a
      href="/certificates/bsnl-internship.jpeg"
      target="_blank"
      rel="noopener noreferrer"
      className="block"
    >
      <div className="border border-gray-700 rounded-xl p-8 bg-gray-900 hover:bg-gray-800 transition">

        <div className="flex items-center gap-4 mb-4">
          <span className="text-3xl">🌐</span>
          <h3 className="text-xl font-semibold text-white">
            BSNL
          </h3>
        </div>

        <p className="text-gray-300">
          <span className="font-medium text-yellow-300">
            Wired & Wireless Communication
          </span>
        </p>

        <p className="text-gray-400 mt-1">
          01 June 2026 – 05 June 2026
        </p>

        <ul className="mt-4 list-disc list-inside text-gray-300 space-y-1">
          <li>Computer Networking</li>
          <li>Wired Communication Systems</li>
          <li>Wireless Technologies</li>
          <li>Network Infrastructure</li>
          <li>Telecom Industry Exposure</li>
        </ul>

        <p className="mt-5 text-blue-400 font-medium">
          View Certificate →
        </p>

      </div>
    </a>

  </div>
</section>

      {/* Projects */}
<section id="projects" className="py-24 px-8 max-w-7xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-4 bg-gradient-to-r from-yellow-300 via-cyan-300 to-purple-400 text-transparent bg-clip-text">
    Featured Projects
  </h2>

  <p className="text-center text-gray-400 mb-16">
    Innovative solutions in Agriculture, Healthcare and Renewable Energy
  </p>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

    {/* AgroDaz */}
    <div className="bg-white/5 backdrop-blur-lg border border-green-400/20 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

      <img
        src="/agrodaz.jpeg"
        alt="AgroDaz"
        className="w-full h-52 object-cover"
      />

      <div className="p-6">

        <span className="text-green-300 text-sm">
          Startup Project
        </span>

        <h3 className="text-3xl font-bold mt-2">
          AgroDaz
        </h3>

        <p className="mt-4 text-gray-400">
          Smart Agriculture System powered by AI, IoT,
          renewable energy and digital marketplace.
        </p>

        <a
          href="/projects/agrodaz"
          className="mt-6 inline-block px-6 py-3 rounded-xl bg-green-500 hover:bg-green-600 transition"
        >
          View Complete Project →
        </a>

      </div>

    </div>

    {/* Medicine ATM */}
    <div className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

      <img
        src="/medicine-atm.png"
        alt="Medicine ATM"
        className="w-full h-52 object-cover"
      />

      <div className="p-6">

        <span className="text-cyan-300 text-sm">
          Healthcare Innovation
        </span>

        <h3 className="text-3xl font-bold mt-2">
          Smart Medicine ATM
        </h3>

        <p className="mt-4 text-gray-400">
          Automated medicine dispensing with RFID,
          authentication and inventory management.
        </p>

        <a
          href="/projects/medicine-atm"
          className="mt-6 inline-block px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 transition"
        >
          View Complete Project →
        </a>

      </div>

    </div>

    {/* Footstep Power */}
    <div className="bg-white/5 backdrop-blur-lg border border-purple-400/20 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

      <img
        src="/footstep.png"
        alt="Footstep Power"
        className="w-full h-52 object-cover"
      />

      <div className="p-6">

        <span className="text-purple-300 text-sm">
          Renewable Energy
        </span>

        <h3 className="text-3xl font-bold mt-2">
          Footstep Power Generation
        </h3>

        <p className="mt-4 text-gray-400">
          Generates electrical energy from human footsteps
          using piezoelectric technology.
        </p>

        <a
          href="/projects/footstep-power"
          className="mt-6 inline-block px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition"
        >
          View Complete Project →
        </a>

      </div>

    </div>
    {/* E-Tongue */}
<div className="bg-white/5 backdrop-blur-lg border border-pink-400/20 rounded-3xl overflow-hidden hover:scale-105 transition duration-300">

  <img
    src="/etongue.png"
    alt="Electronic Tongue"
    className="w-full h-52 object-cover"
  />

  <div className="p-6">

    <span className="text-pink-300 text-sm">
      Biomedical Innovation
    </span>

    <h3 className="text-3xl font-bold mt-2">
      Electronic Tongue
    </h3>

    <p className="mt-4 text-gray-400">
      Smart taste sensing system that analyzes liquid samples
      using sensor arrays and machine learning techniques for
      quality assessment and classification.
    </p>

   <a
  href="/projects/e-tongue"
  className="mt-6 inline-block px-6 py-3 rounded-xl bg-pink-500 hover:bg-pink-600 transition"
>
  View Complete Project →
</a>

  </div>

</div>

  </div>

</section>{/* FUTURE VISION */}
<section id="future-vision" className="py-24 px-8 max-w-6xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-cyan-300 via-purple-400 to-yellow-300 text-transparent bg-clip-text">
    Future Vision & Career Objective
  </h2>

  <div className="bg-white/5 backdrop-blur-xl border border-cyan-500/20 rounded-3xl p-10">

    <p className="text-lg text-gray-300 leading-9">
      I aspire to build a successful career in both
      <span className="text-cyan-300 font-semibold"> Core Electronics </span>
      and
      <span className="text-purple-300 font-semibold"> Software Development </span>
      domains by combining my knowledge of Electronics, VLSI Design,
      Embedded Systems, IoT, Artificial Intelligence and Modern Software Technologies.
    </p>

    <p className="text-lg text-gray-300 leading-9 mt-6">
      My long-term vision is to contribute to next-generation
      semiconductor technologies, intelligent embedded systems,
      smart automation solutions, sustainable innovations and
      AI-driven applications that create real-world impact.
    </p>

    <p className="text-lg text-gray-300 leading-9 mt-6">
      Along with technical expertise, I possess strong communication,
      leadership and teamwork abilities. I am committed to taking
      ownership of responsibilities, adapting to new challenges and
      delivering assigned tasks efficiently within deadlines while
      maintaining quality and professionalism.
    </p>

    <div className="grid md:grid-cols-3 gap-6 mt-10">

      <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-6 text-center">
        <h3 className="text-xl font-bold text-cyan-300">
          Communication
        </h3>
        <p className="text-gray-400 mt-2">
          Effective presentation, collaboration and interpersonal skills.
        </p>
      </div>

      <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-6 text-center">
        <h3 className="text-xl font-bold text-purple-300">
          Leadership
        </h3>
        <p className="text-gray-400 mt-2">
          Ability to lead projects, coordinate teams and drive innovation.
        </p>
      </div>

      <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 text-center">
        <h3 className="text-xl font-bold text-yellow-300">
          Time Management
        </h3>
        <p className="text-gray-400 mt-2">
          Dedicated to completing tasks on time with quality outcomes.
        </p>
      </div>

    </div>

  </div>

</section>
            {/* Contact */}
      {/* Contact */}
<section id="contact" className="py-24 px-8 max-w-6xl mx-auto">

  <h2 className="text-5xl font-bold text-center mb-6 bg-gradient-to-r from-yellow-300 via-cyan-300 to-purple-400 text-transparent bg-clip-text">
    Let's Connect
  </h2>

  <p className="text-center text-gray-400 mb-12">
    Open to Internships, Research Opportunities, Collaborations and Innovation Projects.
  </p>

  <div className="flex flex-wrap justify-center gap-6">

    {/* Email */}
    <a
      href="mailto:aafrinfathima66@gmail.com"
      className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/5 border border-red-400/20 hover:border-red-400 transition"
    >
      <FaEnvelope className="text-red-400 text-2xl" />
      <span>Email Me</span>
    </a>

    {/* LinkedIn */}
    <a
      href="https://www.linkedin.com/in/aafrin-zanofiya-fathima-m-4265b0348"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/5 border border-cyan-400/20 hover:border-cyan-400 transition"
    >
      <FaLinkedin className="text-cyan-400 text-2xl" />
      <span>LinkedIn Profile</span>
    </a>

    {/* GitHub */}
    <a
      href="https://github.com/Zanofiya"
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white/5 border border-purple-400/20 hover:border-purple-400 transition"
    >
      <FaGithub className="text-purple-400 text-2xl" />
      <span>GitHub Portfolio</span>
    </a>

  </div>

</section>
<p className="text-center text-gray-500 mt-12">
  © 2026 Aafrin Zanofiya Fathima M | Electronics & Communication Engineer
</p>

    </main>
  );
}