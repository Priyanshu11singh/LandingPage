export default function Templates() {
  const cards = [
    {
      title: "Chatbot for Marketing",
      desc: "Provide recommendations and process transactions.",
    },
    {
      title: "Chatbot for HR",
      desc: "Find talent and interact with candidates effectively.",
    },
    {
      title: "Chatbot for Support",
      desc: "Automate customer queries and improve response time.",
    },
  ];
  return (
    <section className="bg-gray-100 px-6 py-12">
      <div className="max-w-screen-xl mx-auto flex gap-12">
        {/* LEFT SIDE */}
        <div className="w-1/3 space-y-6">
          <h1 className="text-4xl font-semibold leading-tight">
            Use <span className="bg-green-200 px-3 rounded-xl">templates</span>{" "}
            to get started your project
          </h1>

          {/* Tags */}
          <div className="flex flex-wrap gap-3">
            {[
              "E-Commerce",
              "Education",
              "Health Care",
              "Financial",
              "HR",
              "Tourism",
            ].map((tag, i) => (
              <span
                key={i}
                className="border px-4 py-1 rounded-full text-sm text-gray-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE  */}
        <div className="w-2/3 overflow-x-auto">
          <div className="flex gap-6 min-w-full">
            {cards.map((card, i) => (
              <div
                key={i}
                className="min-w-[48%] bg-white rounded-2xl p-5 shadow-sm flex-shrink-0"
              >
                {/* Chat UI */}
                <div className="bg-gray-100 rounded-xl p-4 h-[140px] mb-4">
                  <div className="bg-white p-2 rounded-md text-xs mb-2">
                    Great! Happy to help...
                  </div>
                  <div className="bg-green-400 text-black p-2 rounded-md text-xs w-fit">
                    Get more customers
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-semibold">{card.title}</h3>

                <p className="text-xs text-gray-500 mt-2">{card.desc}</p>

                <button className="mt-4 w-full bg-black text-white py-2 rounded-full text-sm">
                  Try template for free ↗
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
