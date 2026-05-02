import { SiNotion, SiGooglemeet, SiEvernote } from "react-icons/si";
import { FaMicrosoft } from "react-icons/fa";
import Conversation from "./Conversation";
import Templates from "./Templates";
import CTA from "./CTA";
import Testimonial from "./Testimonial";

export default function Section() {
  return (
    <>
      <section className="bg-gray-100 px-6 py-12">
        <div className="max-w-screen-xl mx-auto bg-white rounded-3xl p-10 grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div className="space-y-6">
            {/* Heading */}
            <h1 className="text-5xl font-semibold leading-tight">
              Deliver a high- <br />
              {/* SAME LINE */}
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                quality
                <span className="bg-yellow-200 px-3 rounded-xl">customer</span>
              </span>
              <br />
              <span className="flex items-center gap-3 mt-2">
                <span className="bg-yellow-200 px-3 rounded-xl">
                  experience
                </span>

                <div className="w-14 h-8 bg-white rounded-full flex items-center p-1 shadow">
                  <div className="w-6 h-6 bg-black rounded-full"></div>
                </div>
              </span>
            </h1>

            <p className="text-gray-500 text-sm max-w-md leading-relaxed">
              Embrace AI chatbot technology in a GPT-4-supported communication
              tool to help your customers, empower your team, and reduce your
              workload.
            </p>

            {/* Bottom Card */}
            <div className="relative bg-[#f3f4f6] rounded-3xl p-8 max-w-md overflow-hidden shadow-sm">
              {/* CENTER ICON (MAIN) */}
              <div className="absolute top-20 left-1/3 -translate-x-1/2 w-16 h-16 bg-white rounded-full shadow flex items-center justify-center">
                <SiGooglemeet className="text-green-500 text-2xl" />
              </div>

              
              {/* Notion */}
              <div className="absolute top-6 left-6 w-12 h-12 bg-white rounded-full shadow flex items-center justify-center">
                <SiNotion />
              </div>

              {/* Evernote */}
              <div className="absolute top-10 right-40 w-12 h-12 bg-white rounded-full shadow flex items-center justify-center">
                <SiEvernote className="text-green-600" />
              </div>

              {/* Microsoft */}
              <div className="absolute top-30 right-10 w-12 h-12 bg-white rounded-full shadow flex items-center justify-center">
                <FaMicrosoft className="text-blue-500" />
              </div>

              {/* Content */}
              <div className="relative z-10 mt-40">
                <h3 className="font-semibold text-gray-800">
                  Automate your workflow with our integrations
                </h3>

                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  Connect Rotar AI with your customer service, sales, marketing,
                  and recruitment tools using our user-friendly API, webhooks,
                  or Zapier integration.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="grid grid-cols-2 gap-5">
            
            <div className="bg-gray-200 rounded-3xl p-5 h-full">
              <p className="font-medium text-sm">James Koklomel</p>

              <div className="bg-green-500 text-white px-3 py-2 rounded-lg text-xs w-fit mt-3">
                I've forgotten my password
              </div>

              <p className="text-xs text-gray-600 mt-3">
                Rotar Robot response...
              </p>

              <p className="font-semibold mt-4">
                Boost conversations 96% with AI
              </p>
            </div>

            
            <div className="bg-green-200 rounded-3xl p-5 h-full">
              <h3 className="font-semibold">
                Always accessible with our live chat.
              </h3>

              <p className="text-sm mt-2 text-gray-700">
                Enhance Communication with Real-Time Live Chat.
              </p>

              <div className="mt-4 space-y-2">
                <div className="bg-white rounded-xl h-10"></div>
                <div className="bg-white rounded-xl h-8"></div>
              </div>
            </div>

            
            <div className="bg-black text-white rounded-3xl p-5 h-full flex flex-col justify-between">
              <div>
                <h3 className="font-semibold">Centralize Your Communication</h3>

                <p className="text-sm mt-2 text-gray-300">
                  Easily respond to chats from all channels.
                </p>
              </div>
            </div>

           
            <div className="bg-green-500 rounded-3xl p-5 flex flex-col items-center justify-center text-center h-full">
              <div className="w-24 h-24 rounded-full border-8 border-white flex items-center justify-center">
                <span className="font-bold text-lg">12.5%</span>
              </div>

              <p className="mt-4 text-sm font-medium">
                Gain valuable insights from your audience
              </p>
              <p className="text-black mt-1 text-sm ">
                Static provide valuable.....
              </p>
            </div>
          </div>
        </div>
      </section>
      <Conversation />
      <Templates />
      <Testimonial />
      <CTA />
    </>
  );
}
