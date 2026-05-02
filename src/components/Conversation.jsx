export default function Conversation() {
  return (
    <section className="bg-gray-100 px-6 py-12">
      <div className="max-w-screen-xl mx-auto bg-white rounded-3xl p-10 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE */}
        <div className="space-y-8">
          {/* Top Card */}
          <div className="bg-white rounded-2xl p-5 shadow-sm max-w-sm">
            <p className="text-sm text-gray-500">
              Throughout your customer’s entire buying journey, Rotar AI allows
              you to delight them at every stage of the way.
            </p>

            <button className=" w-full mt-4 bg-black text-white px-5 py-2 rounded-full text-sm">
              Get Started ↗
            </button>
          </div>

          {/* Steps */}
          <div className="space-y-4">
            <div className="bg-yellow-200 p-4 rounded-2xl max-w-xs">
              <h3 className="font-semibold">Engage</h3>
              <p className="text-xs mt-1 text-gray-700">
                Reach out to visitors proactively ..........
              </p>
            </div>

            <div className="">
              <h3 className="font-semibold">Nurture</h3>
              <p className="text-xs text-gray-500">
                Lead customers to a sale through tailored offerings.
              </p>
            </div>

            <div className="">
              <h3 className="font-semibold">Qualify</h3>
              <p className="text-xs text-gray-500">
                Generate and qualify prospects automatically.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-8">
          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            {/* FIRST LINE */}
            <span className="flex items-center whitespace-nowrap">
              <span className="bg-green-200 px-4 py-1 rounded-[20px_40px_20px_40px]">
                Redefining
              </span>
              <span className="ml-2">Conversations</span>
            </span>
            {/* SECOND LINE */}
            and{" "}
            <span className="bg-green-200 px-4 py-1 rounded-[20px_40px_20px_40px]">
              Enhancing
            </span>{" "}
            User <br />
            {/* THIRD LINE */}
            <span className="flex items-center gap-6 mt-3">
              experience
              {/* Toggle */}
              <div className="relative w-28 h-12 border border-gray-400 rounded-full flex items-center justify-center">
                <div className="absolute w-24 h-10 border border-gray-300 rounded-full"></div>
                <div className="absolute w-20 h-8 border border-gray-200 rounded-full"></div>

                <div className="flex items-center gap-2 text-lg">👁️ →</div>
              </div>
            </span>
          </h1>

         
          {/* Image Section */}
          <div className="relative w-full h-[340px]">
           
            <div className="bg-green-200 rounded-3xl w-full h-full"></div>

            {/* Laptop */}
            <div className="absolute top-10 left-12 w-[340px] h-[200px] bg-black rounded-lg shadow-lg"></div>

            {/* Phone */}
            <div className="absolute bottom-0 left-6 w-[100px] h-[170px] bg-black rounded-xl border-4 border-gray-200"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
