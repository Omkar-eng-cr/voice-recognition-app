export default function Home() {
  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{
        backgroundImage: "url('/aissmsioit.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Faded overlay for readability */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px]"></div>

      {/* Main content */}
      <div className="relative z-10 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-4">
          Welcome to <span className="text-blue-600">Voice Assist</span>
        </h1>

        <p className="text-gray-700 text-lg leading-relaxed mb-6">
          <strong>Voice Assist</strong> is designed to empower people with  disabilities — 
          especially those who are paralyzed — to interact with their surroundings effortlessly 
          using <strong>voice recognition technology</strong>.  
          Our goal is to make daily life more independent, safe, and dignified.
        </p>

        <div className="bg-blue-50 border border-blue-200 p-4 rounded-xl shadow-sm text-blue-800 mb-6">
          <p>
            🗣️ Use your <strong>voice</strong> to perform tasks like turning on fans, 
            switching off lights, or sending SOS alerts — all hands-free and instant.
          </p>
        </div>

        <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-full shadow-md hover:bg-blue-700 transition">
          Get Started
        </button>

        <p className="mt-6 text-gray-600 text-sm">
          
        </p>
      </div>
    </div>
  );
}
