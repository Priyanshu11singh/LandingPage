export default function Footer() {
  return (
    <footer className="bg-gray-100 px-6 py-10">
      <div className="max-w-7xl mx-auto bg-black text-white rounded-3xl p-10">
        {/* TOP SECTION */}
        <div className="grid md:grid-cols-4 gap-10">
          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="text-white">About Rotar AI</li>
              <li className="text-white">Pricing</li>
              <li className="text-white">Demo</li>
            </ul>
          </div>

         
          <div>
            <h3 className="font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="text-white">Blog</li>
              <li className="text-white">Events</li>
              <li className="text-white">Tool Library</li>
            </ul>
          </div>

          
          <div>
            <h3 className="font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="text-white">Terms of Use</li>
              <li className="text-white">Privacy Policy</li>
            </ul>
          </div>

          {/* Right Text */}
          <div>
            <p className="text-gray-400 text-sm leading-relaxed">
              We are at the forefront of AI chatbot development, revolutionizing
              the way businesses engage with their customers.
            </p>
          </div>
        </div>

        
        <div className="border-t border-gray-700 my-8"></div>

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Social Buttons */}
          <div className="flex gap-3">
            {["Instagram", "LinkedIn", "Twitter", "Github"].map((item, i) => (
              <button
                key={i}
                className="border border-gray-600 px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Copyright */}
          <div className="w-full border border-gray-600 py-3 rounded-full text-center text-sm text-white">
            ⚙️ Rotar AI. All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
}
