export default function Testimonial() {
  return (
    <section className="bg-gray-100 px-6 py-12">
      <div className="max-w-screen-xl mx-auto space-y-10">

        {/* TOP TEXT */}
        <div className="flex justify-between items-start">
          <h1 className="text-4xl font-semibold max-w-lg">
            What top-tier companies tell about our product
          </h1>

          <p className="text-sm text-gray-500 max-w-xs">
            Join the growing number of businesses and companies that have
            experienced the transformative impact of our chatbot services.
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="bg-white rounded-3xl p-8 grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT IMAGE */}
          <div>
            <div className="rounded-3xl overflow-hidden">
              <img
                src="/image1.png"
                alt="person"
                className="w-full h-[300px] object-cover"
              />
            </div>

            <h3 className="mt-4 text-green-600 font-semibold">
              Mbida Messi
            </h3>
            <p className="text-xs text-gray-500">
              Founder ERC Musio Market Store
            </p>
          </div>

          {/* RIGHT TESTIMONIAL */}
          <div className="space-y-6">

            {/* GREEN CARD */}
            <div className="bg-green-400 p-6 rounded-[30px_80px_30px_80px]">
              <span className="text-xs text-black px-3 py-1 rounded-full bg-white/80  backdrop-blur-sm">
  Client Testimonial
</span>

              <p className="mt-4 text-sm leading-relaxed">
                I was amazed by the level of assistance I received from the AI
                Chatbot provided by ROTAR AI. It quickly understood my questions
                and provided accurate and helpful responses.
              </p>
            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center">

              {/* Pagination */}
              <div className="border px-4 py-1 rounded-full text-sm">
                1 / 4
              </div>

              {/* Button */}
              <button className="bg-black text-white px-5 py-2 rounded-full text-sm">
                See more testimonial ↗
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}