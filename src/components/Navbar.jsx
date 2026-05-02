export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-gray-100 px-10 py-4 flex items-center justify-between">
      
      {/* Left (empty or logo) */}
      <div></div>

      {/* Center Links */}
      <div className="flex gap-8 text-sm text-gray-700">
        <a href="#" className="hover:text-black transition">Product</a>
        <a href="#" className="hover:text-black transition">Solutions</a>
        <a href="#" className="hover:text-black transition">Resources</a>
        <a href="#" className="hover:text-black transition">Pricing</a>
      </div>

      {/* Right Button */}
      <div>
        <button className="bg-green-500 hover:bg-green-600 text-white text-sm px-5 py-2 rounded-full transition">
          Book a demo ↗
        </button>
      </div>

    </nav>
  );
}