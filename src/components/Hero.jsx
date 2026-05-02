import Companies from "./Companies";

export default function Hero() {
  return (
    <>
    <section className="bg-gray-100 py-6 px-10">
      <div className="max-w-7xl mx-auto bg-white rounded-3xl p-8 grid md:grid-cols-2 gap-10">
        {/* LEFT SIDE */}
        <div>
          <h1 className="text-5xl font-semibold leading-tight">
            Website Development <br />& Designing{" "}
            <span className="bg-green-200 px-3 rounded-xl">for</span> <br />
            {/* Business Growth + Toggle */}
            <span className="flex items-center gap-3 mt-2">
              <span className="bg-green-200 px-3 rounded-xl">
                Business Growth
              </span>

              <div className="w-14 h-8 bg-white rounded-full flex items-center p-1 shadow">
                <div className="w-6 h-6 bg-black rounded-full"></div>
              </div>
            </span>
          </h1>

          <p className="text-gray-500 mt-6 text-sm max-w-md">
            Embrace AI chatbot technology in a GPT-4-supported communication
            tool to help your customers, empower your team, and reduce your
            workload.
          </p>

          {/* Bottom Cards */}
          <div
            className="bg-[#e8d3a6] p-6 w-[420px] h-[180px] rounded-[40px_80px_40px_80px]">
            <h3 className="font-medium text-lg">
              Guide: The Rotar AI Tutorial Hand Book
            </h3>

            <p className="text-sm text-gray-600 mt-3">
              Everything you need to know about the first steps in chatbots.
            </p>
          </div>
        </div>

       
        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-6">
          {/* Form */}
          <div className="border-[6px] border-yellow-200 rounded-3xl p-6 bg-gray-50">
            <h3 className="font-semibold mb-4">
              You can start with just one click.
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full p-3 rounded-lg border"
              />

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email"
                  className="p-3 rounded-lg border"
                />
                <input
                  type="text"
                  placeholder="Phone No"
                  className="p-3 rounded-lg border"
                />
              </div>

              <select className="w-full p-3 rounded-lg border">
                <option>Service</option>
                <option>Web Development</option>
                <option>UI/UX</option>
              </select>

              <div className="flex justify-end">
                <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full mt-4">
                  Submit ↗
                </button>
              </div>
            </div>
          </div>

          {/* Cards  */}
          <div className="flex gap-4">
            {/* GREEN CARD */}
            <div
              className="w-56 h-36 rounded-2xl p-5 bg-gradient-to-br from-green-200 via-green-300 to-green-100  relative overflow-hidden"
            >
              {/* dotted pattern */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#000_1px,transparent_1px)] bg-[size:10px_10px]"></div>

              <div className="relative z-10">
                <h2 className="text-3xl font-medium">+ 500</h2>
                <p className="text-xs mt-2 text-gray-700">
                  Big companies use Rotar AI for their services
                </p>
              </div>
            </div>

            {/* BLACK CARD */}
            <div className="w-56 h-36 rounded-2xl p-5 text-white relative overflow-hidden bg-black">
              {/* radial glow effect */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.15),transparent_50%)]"></div>

              {/* stars */}
              <div className="relative z-10 text-lg">✨ ✨ ✨</div>

              <p className="relative z-10 mt-3 text-lg">
                AI-driven <br /> customer service
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <Companies />
    </>
  );
}
