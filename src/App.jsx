import { Feature } from "framer-motion";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Features from "./components/Features";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      {/* Push content below fixed navbar */}
      <main className="pt-20">
        <Hero />
        <Features />
        <Footer />
      </main>
       
    </div>
  );
}

export default App;