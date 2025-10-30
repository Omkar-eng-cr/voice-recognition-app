import { Link } from "react-router-dom";
import "@fontsource/open-sans"; // 👈 Import Open Sans

export default function Navbar() {
  return (
    <nav
      className="bg-white/90 backdrop-blur-sm text-gray-800 px-10 py-4 flex justify-between items-center shadow-sm border-b border-gray-200 sticky top-0 z-50 font-[Open_Sans]"
      style={{ fontFamily: "'Open Sans', sans-serif" }}
    >
      {/* Brand */}
      <h1 className="text-2xl font-extrabold text-blue-600 tracking-wide hover:text-blue-700 transition duration-300">
        Voice Assist
      </h1>

      {/* Navigation Links */}
      <div className="flex space-x-6">
        {[
          { name: "Home", path: "/" },
          { name: "Voice to Text", path: "/voice-to-text" },
          { name: "Profile", path: "/profile" },
          { name: "About", path: "/about" },
          { name: "Contact", path: "/contact" },
          { name: "Help", path: "/help" },
        ].map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="relative text-gray-700 hover:text-blue-600 font-semibold transition duration-300
                       after:content-[''] after:absolute after:w-0 after:h-[2px] after:left-0 after:-bottom-1 
                       after:bg-blue-600 hover:after:w-full after:transition-all after:duration-300"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
