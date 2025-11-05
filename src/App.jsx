import { motion } from "framer-motion";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="text-gray-900">
      <Navbar />

      <section id="home" className="h-screen flex flex-col justify-center items-center bg-gray-100 text-center">
        <motion.h2 
          className="text-5xl font-bold" 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
          Welcome to Our Business
        </motion.h2>
        <motion.p 
          className="mt-4 text-lg text-gray-600" 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          transition={{ delay: 0.5 }}
        >
          We provide top-notch services to help your business grow.
        </motion.p>
        <motion.a 
          href="#contact" 
          className="mt-6 px-8 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow-md hover:shadow-xl transition-transform will-change-transform"
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
        >
          Get Started
        </motion.a>
      </section>

      <section id="features" className="h-screen flex flex-col justify-center items-center bg-white text-center">
        <h2 className="text-4xl font-bold">Our Features</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-8">
          {["Custom Designs", "SEO Optimization", "Fast Performance"].map((feature, index) => (
            <motion.div 
              key={index} 
              className="bg-gray-100 p-6 shadow-lg rounded-lg w-72 hover:shadow-2xl transition-transform will-change-transform"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.3 }}
            >
              <h3 className="text-xl font-semibold">{feature}</h3>
              <p className="mt-2 text-gray-600">We offer {feature.toLowerCase()} for your success.</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="pricing" className="h-screen flex flex-col justify-center items-center bg-gray-100 text-center">
        <h2 className="text-4xl font-bold">Pricing</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-8">
          {["Basic", "Pro", "Enterprise"].map((plan, index) => (
            <motion.div 
              key={index} 
              className="bg-white p-6 shadow-lg rounded-lg w-72 hover:shadow-2xl transition-transform will-change-transform"
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
            >
              <h3 className="text-xl font-semibold">{plan}</h3>
              <p className="mt-2 text-gray-600">${(index + 1) * 99}/month - Premium features included.</p>
              <a href="#contact" className="mt-4 px-6 py-2 block bg-blue-500 text-white rounded-lg shadow-md hover:shadow-xl transition-transform will-change-transform"
                style={{ transformOrigin: "center" }}
              >
                Choose Plan
              </a>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="h-screen flex flex-col justify-center items-center bg-white text-center">
        <h2 className="text-4xl font-bold">Contact Us</h2>
        <p className="mt-4 text-gray-600">Reach out today and let's discuss your project!</p>
        <motion.a 
          href="mailto:example@business.com" 
          className="mt-6 px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg shadow-md hover:shadow-xl transition-transform will-change-transform"
          whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
        >
          Email Us
        </motion.a>
      </section>

      <footer className="h-20 flex items-center justify-center bg-gray-900 text-white text-center">
        <p>© {new Date().getFullYear()} Example Site. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
