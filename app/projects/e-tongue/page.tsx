import coverImage from "./e-tongue-cover.png";
import { FaBrain, FaRobot, FaMicrochip } from "react-icons/fa";
export default function ETongueProject() {
  return (
   <main className="relative min-h-screen text-white px-8 py-20 overflow-hidden">
    <FaBrain className="absolute top-32 left-20 text-pink-400 text-5xl opacity-20 animate-pulse" />

<FaRobot className="absolute bottom-40 right-20 text-cyan-400 text-5xl opacity-20 animate-bounce" />

<FaMicrochip className="absolute top-1/2 right-32 text-purple-400 text-5xl opacity-20 animate-pulse" />

  {/* Background Gradient */}
  <div className="absolute inset-0 bg-gradient-to-br from-black via-pink-950 to-black"></div>

  {/* Glow Effects */}
  <div className="absolute top-20 left-20 w-72 h-72 bg-pink-500/20 blur-[150px] rounded-full animate-pulse"></div>

  <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-500/20 blur-[180px] rounded-full animate-pulse"></div>

  <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500/10 blur-[160px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
<div
  className="absolute inset-0 opacity-10"
  style={{
    backgroundImage: `
      linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
    `,
    backgroundSize: "50px 50px",
  }}
></div>
  {/* Content */}
  <div className="relative z-10">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-6xl font-bold text-pink-400 mb-6">
          Electronic Tongue (E-Tongue)
        </h1>
<div className="inline-block px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-lg">
  🏆 Smart India Hackathon 2025 Project
</div>
        <p className="text-xl text-gray-300 mb-10">
          AI-based liquid quality analysis system inspired by the
          human tongue for detecting taste patterns and identifying
          liquid compositions.
        </p>

        {/* Background Image */}
  <img
  src={coverImage.src}
  alt="AgroDaz"
  className="w-full max-w-3xl mx-auto mt-12 rounded-3xl shadow-2xl border border-cyan-500"
/>

        <h2 className="text-3xl font-bold text-pink-300 mb-4">
          Project Overview
        </h2>

        <p className="text-gray-300 leading-8">
          The Electronic Tongue (E-Tongue) is an intelligent sensing
          system designed to mimic human taste perception using sensor
          arrays and Artificial Intelligence. The system analyzes
          liquids such as water, milk, juices and other beverages,
          providing quality assessment and classification.
        </p>
        {/* Problem Statement */}
<h2 className="text-3xl font-bold text-pink-300 mt-12 mb-4">
  Problem Statement
</h2>

<p className="text-gray-300 leading-8">
  The quality, authenticity, and taste profile of herbal extracts and
  medicinal plant products are traditionally evaluated through manual
  laboratory testing and expert analysis. These methods are often
  time-consuming, expensive, and subjective. There is a need for an
  intelligent system that can rapidly identify adulteration, classify
  taste profiles, and ensure product quality using modern sensing and
  Artificial Intelligence technologies.
</p>

{/* Methodology */}
<h2 className="text-3xl font-bold text-pink-300 mt-12 mb-4">
  Methodology
</h2>

<p className="text-gray-300 leading-8">
  The proposed Electronic Tongue system utilizes a sensor array
  consisting of pH, conductivity, TDS, gas, and proximity sensors
  to analyze herbal liquid samples. Sensor outputs are collected
  through Arduino/ESP32-based acquisition systems and processed for
  feature extraction. Machine Learning algorithms such as PCA and SVM
  are then applied to classify taste profiles, detect adulteration,
  and identify medicinal plant characteristics. The results are
  displayed through a cloud-based dashboard and mobile application.
</p>

{/* System Flowchart */}
<h2 className="text-3xl font-bold text-pink-300 mt-12 mb-8 text-center">
  System Flowchart
</h2>

<div className="flex flex-col items-center gap-4">

  <div className="bg-pink-500/20 border border-pink-400 px-8 py-4 rounded-xl">
    Herbal Extract Sample Input
  </div>

  <div className="text-3xl">↓</div>

  <div className="bg-pink-500/20 border border-pink-400 px-8 py-4 rounded-xl text-center">
    Sensor Array
    <br />
    (pH, Conductivity, TDS, Gas Sensors)
  </div>

  <div className="text-3xl">↓</div>

  <div className="bg-pink-500/20 border border-pink-400 px-8 py-4 rounded-xl text-center">
    Signal Conditioning &
    <br />
    Data Acquisition
    <br />
    (Arduino / ESP32)
  </div>

  <div className="text-3xl">↓</div>

  <div className="bg-pink-500/20 border border-pink-400 px-8 py-4 rounded-xl">
    Preprocessing & Feature Extraction
  </div>

  <div className="text-3xl">↓</div>

  <div className="bg-pink-500/20 border border-pink-400 px-8 py-4 rounded-xl text-center">
    Machine Learning Models
    <br />
    (PCA, SVM, Classification)
  </div>

  <div className="text-3xl">↓</div>

  <div className="bg-green-500/20 border border-green-400 px-8 py-4 rounded-xl text-center">
    Adulteration Detection &
    <br />
    Taste Profile Classification
  </div>

  <div className="text-3xl">↓</div>

  <div className="bg-cyan-500/20 border border-cyan-400 px-8 py-4 rounded-xl text-center">
    Cloud Dashboard / Mobile App
  </div>

  <div className="text-3xl">↓</div>

  <div className="bg-yellow-500/20 border border-yellow-400 px-8 py-4 rounded-xl text-center">
    Final Quality Report
    <br />
    & Database Storage
  </div>

</div>

{/* Expected Output */}
<h2 className="text-3xl font-bold text-pink-300 mt-12 mb-4">
  Expected Output
</h2>

<ul className="list-disc ml-8 text-gray-300 space-y-3">
  <li>Detection of adulterated herbal extracts.</li>
  <li>Identification of medicinal plant samples.</li>
  <li>Taste profile classification using AI models.</li>
  <li>Cloud database storage of analysis results.</li>
  <li>Generation of quality assessment reports.</li>
</ul>

{/* Applications */}
<h2 className="text-3xl font-bold text-pink-300 mt-12 mb-4">
  Applications
</h2>

<ul className="list-disc ml-8 text-gray-300 space-y-3">
  <li>Ayurvedic and Herbal Medicine Industry.</li>
  <li>Food and Beverage Quality Analysis.</li>
  <li>Pharmaceutical Quality Control.</li>
  <li>Research Laboratories.</li>
  <li>Smart Agriculture and Plant Authentication.</li>
</ul>

{/* Future Scope */}
<h2 className="text-3xl font-bold text-pink-300 mt-12 mb-4">
  Future Scope
</h2>

<p className="text-gray-300 leading-8">
  Future enhancements include integrating Deep Learning models,
  expanding the sensor array for more accurate taste recognition,
  supporting real-time IoT monitoring, developing portable handheld
  E-Tongue devices, and creating a large cloud-based medicinal plant
  database for intelligent classification and predictive analytics.
</p>

        <h2 className="text-3xl font-bold text-pink-300 mt-12 mb-4">
          Features
        </h2>

        <ul className="list-disc ml-8 text-gray-300 space-y-3">
          <li>Liquid Quality Detection</li>
          <li>Taste Pattern Recognition</li>
          <li>AI Based Classification</li>
          <li>Real-Time Sensor Monitoring</li>
          <li>Smart Food & Beverage Analysis</li>
        </ul>

        <h2 className="text-3xl font-bold text-pink-300 mt-12 mb-4">
          Technologies Used
        </h2>

        <div className="flex flex-wrap gap-4">
          {[
            "AI",
            "Machine Learning",
            "Sensor Arrays",
            "IoT",
            "Embedded Systems",
            "Arduino",
            "Data Analytics",
          ].map((tech) => (
            <span
              key={tech}
              className="px-5 py-2 bg-pink-500/20 border border-pink-400 rounded-xl"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-12">
          <a
            href="/"
            className="px-6 py-3 bg-pink-500 rounded-xl hover:bg-pink-600"
          >
            ← Back to Portfolio
          </a>
        </div>

      </div>
  </div>
    </main>
  );
}