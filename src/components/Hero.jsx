import { motion } from "framer-motion";

function Hero({ onBookClick }) {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-linear-to-br from-white to-green-50">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">
        {/* LEFT SIDE */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            Transform Your Body, <br />
            <span className="text-green-600">Transform Your Life</span>
          </motion.h1>

          <p className="mt-6 text-gray-600 text-lg">
            Personalized weight loss programs designed to help you achieve
            sustainable results with expert guidance.
          </p>

          <div className="mt-8 flex gap-4">
            <button
              onClick={onBookClick}
              className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
            >
              Book Consultation
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex justify-center">
          <img
            src="https://images.unsplash.com/photo-1554284126-aa88f22d8b74"
            alt="Fitness"
            className="rounded-2xl shadow-lg w-full max-w-md"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
