export default function CTA() {
  return (
    <section className="bg-gray-100 px-6 py-12">
      <div className="max-w-screen-xl mx-auto">
        <div
          className="bg-gradient-to-r from-green-400 to-green-500 p-10 text-black 
          rounded-tl-[20px] 
          rounded-tr-[120px] 
          rounded-br-[60px] 
          rounded-bl-[120px]"
        >

          {/* CONTENT WRAPPER */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">

            {/* LEFT CONTENT */}
            <div>
              <h1 className="text-3xl md:text-4xl font-semibold leading-snug">
                <span className="whitespace-nowrap">
                  Take control of your productivity
                </span>
                <br />
                with a GPT-4 chatbot now
              </h1>

              <p className="text-sm text-black/70 mt-4 max-w-md">
                Transform your Customer Service with Rotar's AI and GPT-4 Powered
                Chatbot Solution. Try it free now.
              </p>
            </div>

            {/* BUTTONS */}
            <div className="flex gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-full text-sm">
                Book a Demo ↗
              </button>

              <button className="border border-black px-6 py-3 rounded-full text-sm flex items-center gap-2">
                Contact Us 📞
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}