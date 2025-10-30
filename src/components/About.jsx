export default function About() {
  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md p-8 mt-10 rounded-2xl border border-gray-200">
      <h2 className="text-3xl font-bold text-blue-700 mb-4 text-center">
        About Voice Assist
      </h2>

      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>Voice Assist</strong> is an innovative project developed with a heartfelt purpose — 
        to empower <strong>paralyzed individuals</strong> by enabling them to control their surroundings 
        through the power of their <strong>voice</strong>. Our system recognizes voice commands to 
        perform daily actions such as turning on the fan or switching off the light, 
        giving users independence and comfort.
      </p>

      <p className="text-gray-700 leading-relaxed mb-4">
        We’ve also integrated an <strong>SOS emergency button</strong> that provides quick assistance 
        in critical situations, ensuring safety and reliability at all times.
      </p>

      <h3 className="text-2xl font-semibold text-blue-600 mt-6 mb-2">Our Team</h3>
      <ul className="list-disc list-inside text-gray-700">
        <li><strong>Omkar Chemate</strong></li>
        <li><strong>Mufid Shaikh</strong></li>
        <li><strong>Vaishnavi Patsker</strong></li>
      </ul>

      <p className="text-gray-700 mt-4">
        We are a group of passionate engineering students from 
        <strong> AISSMS Institute of Information Technology (AISSMS IOIT)</strong>, 
        dedicated to making technology more inclusive and accessible for everyone.
      </p>

      <div className="mt-6 bg-blue-50 border border-blue-200 p-4 rounded-xl">
        <p className="text-blue-800 text-sm">
          💡 <strong>Our Vision:</strong> To use voice recognition and automation to help 
          differently-abled individuals live more independently and confidently.
        </p>
      </div>
    </div>
  );
}
