export default function Help() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6 font-open-sans">
      {/* Header */}
      <h1 className="text-4xl font-bold text-blue-700 text-center mb-8">
        Need Help? 💡
      </h1>
      <p className="text-center text-gray-700 mb-12 max-w-3xl mx-auto text-lg">
        This section provides guidance and important cautions for using the Voice Recognition App safely and effectively.
      </p>

      {/* Instructions Section */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-3xl p-8 border border-gray-200 mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">How to Use the App</h2>
        <ul className="list-decimal list-inside text-gray-700 space-y-3">
          <li>Click the <strong>🎤 Start Listening</strong> button to begin voice recognition.</li>
          <li>Speak clearly and slowly into your device’s microphone.</li>
          <li>The transcribed text will appear in the text area in real-time.</li>
          <li>Click <strong>🛑 Stop Listening</strong> when you want to end voice capture.</li>
          <li>Use the <strong>Emergency SOS</strong> buttons to quickly notify your guardian, police, or ambulance in case of emergencies.</li>
        </ul>
      </div>

      {/* Caution Section */}
      <div className="max-w-4xl mx-auto bg-red-50 shadow-lg rounded-3xl p-8 border border-red-200 mb-10">
        <h2 className="text-2xl font-semibold text-red-700 mb-4">Important Cautions ⚠️</h2>
        <ul className="list-disc list-inside text-red-700 space-y-3">
          <li>Ensure your microphone is working and not blocked.</li>
          <li>Do not rely solely on the app for emergencies — always call local authorities if necessary.</li>
          <li>Check the SOS contacts are correct and reachable.</li>
          <li>Keep your device charged to ensure the app works during emergencies.</li>
          <li>Use the app in a quiet environment for better accuracy of voice recognition.</li>
          <li>Do not share sensitive personal information publicly in the text output.</li>
        </ul>
      </div>

      {/* Tips Section */}
      <div className="max-w-4xl mx-auto bg-green-50 shadow-lg rounded-3xl p-8 border border-green-200">
        <h2 className="text-2xl font-semibold text-green-800 mb-4">Tips for Best Experience 💡</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-3">
          <li>Use a headset or earphones with a microphone for clearer audio capture.</li>
          <li>Speak one command at a time to ensure accurate transcription.</li>
          <li>Regularly update your emergency contact numbers in the profile section.</li>
          <li>Review your voice-to-text output to confirm accuracy before taking action.</li>
        </ul>
      </div>
    </div>
  );
}
