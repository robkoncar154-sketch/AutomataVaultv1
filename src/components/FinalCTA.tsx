import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, MessageSquare } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="relative py-32 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-violet-600/20 to-cyan-500/20"></div>

      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px bg-cyan-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.2, 1, 0.2],
              scale: [1, 2, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12"
          >
            <div className="relative w-32 h-32 mx-auto mb-8">
              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-0 border-2 border-cyan-500/30 rounded-lg"
              />
              <motion.div
                animate={{
                  rotate: -360,
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-4 border-2 border-violet-500/30 rounded-lg"
              />
              <div className="absolute inset-8 bg-slate-900 rounded-lg border border-cyan-500/50 flex items-center justify-center">
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.5, 1, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                  }}
                >
                  <Sparkles size={32} className="text-cyan-400" />
                </motion.div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Your Future Is <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">Automated</span>.
              <br />
              Let's Build It Together.
            </h2>

            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Book a personalized demo to see how AutomataVault can revolutionize your business operations.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            >
              <motion.a
                whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(6, 182, 212, 0.7)' }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="group px-10 py-5 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-lg text-white text-lg font-bold shadow-2xl shadow-cyan-500/50 transition-all duration-300 flex items-center gap-3"
              >
                Book a Demo
                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className="px-10 py-5 bg-transparent border-2 border-cyan-500 rounded-lg text-cyan-400 text-lg font-bold hover:bg-cyan-500/10 transition-all duration-300 flex items-center gap-3"
              >
                <MessageSquare size={24} />
                Talk to an AI Specialist
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="pt-8 text-sm text-gray-500"
            >
              <p>Free consultation • No credit card required • Get started in minutes</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
