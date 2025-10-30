import { useState } from "react";

export default function VoiceToText() {
  const [text, setText] = useState("");
  const [isListening, setIsListening] = useState(false);
  let recognition;

  // Start Listening
  const handleStart = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return alert("Speech Recognition not supported in your browser");

    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");
      setText(transcript);
    };

    recognition.start();
    setIsListening(true);
  };

  // Stop Listening
  const handleStop = () => {
    recognition && recognition.stop();
    setIsListening(false);
  };

  // SOS Actions
  const handleSOS = (type) => {
    let number = "";
    let label = "";

    if (type === "ambulance") {
      number = "+917249293461";
      label = "Ambulance";
    } else if (type === "police") {
      number = "+919307696312";
      label = "Police";
    } else if (type === "guardian") {
      number = "7387011269"; 
      label = "Guardian";
    }

    const message = encodeURIComponent(`🚨 Emergency Alert: ${label} assistance requested immediately.`);
    const whatsappUrl = `https://wa.me/${number}?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-6 font-open-sans">
      {/* Header */}
      <h1 className="text-4xl font-semibold text-gray-900 mb-3 tracking-tight">
        Voice to Text
      </h1>
      <p className="text-gray-600 mb-12 text-center max-w-lg text-base">
        Convert your voice into accurate text and trigger emergency SOS actions instantly.
      </p>

      {/* Card */}
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-3xl border border-gray-200 p-10 transition-transform hover:scale-[1.02] duration-300 ease-in-out">
        {/* Listening Controls */}
        <div className="flex justify-center mb-8 gap-4">
          {!isListening ? (
            <button
              onClick={handleStart}
              className="px-8 py-3 rounded-full bg-blue-700 text-white font-medium shadow-md hover:bg-blue-600 transition-all duration-300"
            >
              🎤 Start Listening
            </button>
          ) : (
            <button
              onClick={handleStop}
              className="px-8 py-3 rounded-full bg-red-600 text-white font-medium shadow-md hover:bg-red-500 transition-all duration-300"
            >
              🛑 Stop Listening
            </button>
          )}
        </div>

        {/* Output Box */}
        <textarea
          className="w-full h-60 bg-gray-50 border border-gray-300 rounded-2xl p-4 text-gray-800 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all text-base"
          value={text}
          readOnly
          placeholder="Speak something to begin..."
        />

        {/* SOS Section */}
        <div className="mt-10 text-center">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Emergency SOS</h3>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => handleSOS("guardian")}
              className="px-6 py-3 rounded-full bg-gray-300 text-gray-900 font-medium shadow hover:bg-gray-200 transition-all"
            >
              👨‍👩‍👧 Guardian
            </button>
            <button
              onClick={() => handleSOS("police")}
              className="px-6 py-3 rounded-full bg-red-600 text-white font-medium shadow hover:bg-red-500 transition-all"
            >
              🚓 Police
            </button>
            <button
              onClick={() => handleSOS("ambulance")}
              className="px-6 py-3 rounded-full bg-blue-700 text-white font-medium shadow hover:bg-blue-600 transition-all"
            >
              🚑 Ambulance
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <p className="mt-10 text-gray-500 text-sm">
        Powered by <span className="text-blue-700 font-semibold">Voice Assist</span>
      </p>
    </div>
  );
}
