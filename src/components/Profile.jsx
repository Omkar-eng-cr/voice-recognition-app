export default function Profile() {
  const user = {
    name: "Omkar Chemate",
    age: 28,
    gender: "Male",
    email: "omkarchemate45@gmail.com",
    phone: "+91 9022904388",
    guardian: {
      name: "Mufid Shaikh",
      phone: "+91 7387011269",
      relation: "Brother ",
    },
    address: "Pune, Maharashtra, India",
    disability: "Paralyzed (Limited Movement)",
    bloodGroup: "B+",
    allergies: "None",
    medicalConditions: "None",
    medications: "Vitamin Supplements",
    about:
      "I’m passionate about using technology and innovation to improve accessibility and empower differently-abled individuals.",
    emergencyContacts: [
      { name: "brother - Aditya Chemate", phone: "+91 9876543210" },
      { name: "Freind - Rushikesh Tandale ", phone: "+91 9123456789" },
    ],
    importantDates: [
      { date: "2025-11-10", event: "Doctor Appointment" },
      { date: "2025-12-01", event: "Physiotherapy Session" },
    ],
    importantMedicines: [
      { name: "Vitamin D", dosage: "1000 IU", time: "Morning" },
      { name: "Calcium", dosage: "500 mg", time: "Evening" },
    ],
    photo: "profile.jpg", // replace with actual image
  };

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-xl p-10 mt-10 rounded-3xl border border-gray-200 font-open-sans">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
        <img
          src={user.photo}
          alt="Profile"
          className="w-44 h-44 rounded-full object-cover border-4 border-blue-500 shadow-md"
        />
        <div className="flex-1">
          <h2 className="text-4xl font-bold text-blue-700 mb-2">{user.name}</h2>
          <p className="text-gray-700 text-lg"><strong>Gender:</strong> {user.gender}</p>
          <p className="text-gray-700 text-lg"><strong>Age:</strong> {user.age}</p>
          <p className="text-gray-700 text-lg"><strong>Email:</strong> {user.email}</p>
          <p className="text-gray-700 text-lg"><strong>Phone:</strong> {user.phone}</p>
          <p className="text-gray-700 text-lg">
            <strong>Guardian:</strong> {user.guardian.name} ({user.guardian.relation}) - {user.guardian.phone}
          </p>
          <span className="inline-block mt-3 bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1 rounded-full">
            {user.disability}
          </span>
        </div>
      </div>

      <hr className="my-8 border-gray-300" />

      {/* Additional Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-gray-700 text-lg">
        <p><strong>Blood Group:</strong> {user.bloodGroup}</p>
        <p><strong>Allergies:</strong> {user.allergies}</p>
        <p><strong>Medical Conditions:</strong> {user.medicalConditions}</p>
        <p><strong>Medications:</strong> {user.medications}</p>
        <p className="sm:col-span-2"><strong>Address:</strong> {user.address}</p>
        <p className="sm:col-span-2"><strong>About:</strong> {user.about}</p>
      </div>

      {/* Emergency Contacts */}
      <div className="mt-8 bg-gray-50 p-6 rounded-xl border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">Emergency Contacts</h3>
        <ul className="list-disc list-inside text-gray-700">
          {user.emergencyContacts.map((contact, idx) => (
            <li key={idx}>
              {contact.name} - {contact.phone}
            </li>
          ))}
        </ul>
      </div>

      {/* Important Dates & Medicines */}
      <div className="mt-8 bg-green-50 p-6 rounded-xl border border-green-200">
        <h3 className="text-xl font-semibold text-green-800 mb-4">Important Dates</h3>
        <ul className="list-disc list-inside text-gray-700 mb-4">
          {user.importantDates.map((item, idx) => (
            <li key={idx}>
              <strong>{item.date}:</strong> {item.event}
            </li>
          ))}
        </ul>

        <h3 className="text-xl font-semibold text-green-800 mb-4">Important Medicines</h3>
        <ul className="list-disc list-inside text-gray-700">
          {user.importantMedicines.map((med, idx) => (
            <li key={idx}>
              <strong>{med.name}</strong> - {med.dosage}, <em>{med.time}</em>
            </li>
          ))}
        </ul>
      </div>

      {/* Accessibility Note */}
      <div className="mt-8 bg-blue-50 p-6 rounded-xl border border-blue-200">
        <p className="text-sm text-blue-800">
          🎤 You can use your <strong>voice</strong> to perform actions and communicate easily through this platform.
        </p>
      </div>

      {/* Edit Profile Button */}
      <div className="mt-8 flex justify-center">
        <button
          className="px-8 py-3 bg-blue-700 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition-all duration-300 text-lg font-open-sans"
        >
          Edit Profile
        </button>
      </div>
    </div>
  );
}
