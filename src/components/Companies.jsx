import { motion } from "framer-motion";

export default function Companies() {
  const companies = ["Company", "Company", "Company", "Company", "Company", "Company"];

  return (
    <section className="bg-gray-100 py-6 overflow-hidden">
      <div className="w-full overflow-hidden">
        
        <motion.div
          className="flex font-semibold gap-16 w-max text-gray-500 text-lg"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            duration: 15,
            ease: "linear",
          }}
        >
          {[...companies, ...companies].map((item, i) => (
            <span key={i} className="whitespace-nowrap">
              {item}
            </span>
          ))}
        </motion.div>

      </div>
    </section>
  );
}