import coverImage from "./flowchart.png";
export default function FootstepPower() {
  return (
    <main className="min-h-screen bg-black text-white p-10">

      {/* Project Title */}
      <h1 className="text-5xl font-bold text-purple-400 mb-6">
        Footstep Power Generation System
      </h1>

      
      {/* Overview */}
      <p className="text-lg text-gray-300 leading-8 mb-8">
        The Footstep Power Generation System converts mechanical
        energy from human footsteps into electrical energy using
        piezoelectric sensors.
      </p>

      {/* Objective */}
      <h2 className="text-3xl font-semibold text-cyan-300 mb-4">
        Project Objective
      </h2>
       <p className="text-gray-300 mb-8">
        To generate renewable energy from human movement and
        store it for practical applications.
      </p>
      {/* System Flowchart */}
<h2 className="text-3xl font-semibold text-cyan-300 mb-4">
  System Flowchart
</h2>

 <img
  src={coverImage.src}
  alt="AgroDaz"
  className="w-full max-w-3xl mx-auto mt-12 rounded-3xl shadow-2xl border border-cyan-500"
/>


     

      {/* Features */}
      <h2 className="text-3xl font-semibold text-cyan-300 mb-4">
        Features
      </h2>

      <ul className="list-disc pl-8 text-gray-300 mb-8">
        <li>Energy generation from footsteps</li>
        <li>Battery charging system</li>
        <li>RFID authentication</li>
        <li>Mobile charging support</li>
      </ul>

      {/* Future Scope */}
      <h2 className="text-3xl font-semibold text-cyan-300 mb-4">
        Future Scope
      </h2>

      <p className="text-gray-300 leading-8">
        The system can be deployed in railway stations,
        shopping malls, airports, and smart city
        infrastructures to generate clean renewable energy.
      </p>

    </main>
  );
}