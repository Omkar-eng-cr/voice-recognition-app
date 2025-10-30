export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6 font-open-sans flex flex-col items-center">
      {/* Header */}
      <h1 className="text-4xl font-bold text-blue-700 mb-6">Contact Us</h1>
      <p className="text-gray-700 text-center max-w-2xl mb-12 text-lg">
        We are here to help you 24/7. Reach out via email, phone, or leave your feedback through the form below.
      </p>

      {/* Contact Info */}
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-3xl border border-gray-200 p-8 mb-10">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Get in Touch</h2>
        <p className="text-gray-700 mb-2"><span className="font-semibold">Email:</span> omkarchemate45@gmail.com</p>
        <p className="text-gray-700 mb-2"><span className="font-semibold">Phone:</span> +91 7387011269</p>
        <p className="text-gray-700"><span className="font-semibold">Address:</span> Pune, Maharashtra, India</p>
      </div>

      {/* Feedback Form */}
      <div className="w-full max-w-4xl bg-white shadow-lg rounded-3xl border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Feedback / Inquiry Form</h2>
        <p className="text-gray-600 mb-4">Please fill out the form below to send us your feedback or inquiry:</p>
        <div className="w-full h-[800px]">
          <iframe
            src=" https://forms.gle/QYQmnmR9V3qRF9f97" width="100%"
            height="100%"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            className="rounded-2xl"
          >
            Loading…
          </iframe>
        </div>
      </div>
    </div>
  );
}
