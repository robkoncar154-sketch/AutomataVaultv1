import { motion } from 'framer-motion';
import { ChevronRight, Cpu, Zap, Network, Brain, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      <div className="absolute inset-0 opacity-40">
        {[...Array(100)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-px h-px bg-cyan-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              boxShadow: '0 0 4px rgba(6, 182, 212, 0.8)',
            }}
            animate={{
              y: [0, -50, 0],
              opacity: [0.1, 1, 0.1],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 2 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d440_1px,transparent_1px),linear-gradient(to_bottom,#06b6d440_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

      <div className="absolute inset-0">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"
            style={{
              top: `${20 + i * 30}%`,
            }}
            animate={{
              opacity: [0.1, 0.5, 0.1],
              scaleX: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 1.3,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-sm font-medium mb-6"
          >
            <Sparkles size={16} className="animate-pulse" />
            <span>Trusted by forward-thinking teams</span>
          </motion.div>

          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent animate-gradient text-glow-sm">
              Automate Growth. Amplify Efficiency.
            </span>
            <br />
            <span className="text-gray-300 font-light">Unlock Your Business Potential with AI.</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed"
          >
            AutomataVault empowers businesses with AI-driven systems for customer support, CRM integration, appointment scheduling, and intelligent website builds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(6, 182, 212, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="relative group px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-lg text-white font-semibold shadow-lg shadow-cyan-500/40 transition-all duration-300 flex items-center gap-2 overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book a Free Demo
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#services"
              className="relative px-8 py-4 bg-transparent border-2 border-cyan-500 rounded-lg text-cyan-400 font-semibold hover:bg-cyan-500/10 transition-all duration-300 overflow-hidden group"
            >
              <span className="relative z-10">Explore Our Solutions</span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-violet-600/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300"></div>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-12 md:mt-20 w-full"
        >
          <div className="relative w-full max-w-6xl mx-auto h-64 sm:h-80 md:h-96 overflow-hidden">
            {[...Array(40)].map((_, i) => {
              const startDelay = (i * 0.15);
              const xPosition = (i * 2.5);
              const isHighlighted = i % 5 === 0;
              const isCyan = i % 2 === 0;

              return (
                <motion.div
                  key={i}
                  className="absolute top-0 w-px h-full"
                  style={{
                    left: `${xPosition}%`,
                    background: isHighlighted
                      ? `linear-gradient(to bottom, transparent, ${isCyan ? 'rgba(6, 182, 212, 0.6)' : 'rgba(139, 92, 246, 0.6)'}, transparent)`
                      : `linear-gradient(to bottom, transparent, ${isCyan ? 'rgba(6, 182, 212, 0.3)' : 'rgba(139, 92, 246, 0.3)'}, transparent)`,
                    filter: isHighlighted ? `drop-shadow(0 0 ${isCyan ? '4px rgba(6, 182, 212, 0.8)' : '4px rgba(139, 92, 246, 0.8)'})` : 'none',
                  }}
                  animate={{
                    y: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 3 + (Math.random() * 2),
                    repeat: Infinity,
                    delay: startDelay,
                    ease: 'linear',
                  }}
                />
              );
            })}

            {[...Array(8)].map((_, i) => {
              const xPosition = 10 + (i * 10);
              const isCyan = i % 2 === 0;

              return (
                <motion.div
                  key={`thick-${i}`}
                  className="absolute top-0 w-0.5 h-full"
                  style={{
                    left: `${xPosition}%`,
                    background: `linear-gradient(to bottom, transparent, ${isCyan ? 'rgba(6, 182, 212, 0.8)' : 'rgba(139, 92, 246, 0.8)'}, transparent)`,
                    filter: `drop-shadow(0 0 6px ${isCyan ? 'rgba(6, 182, 212, 1)' : 'rgba(139, 92, 246, 1)'})`,
                  }}
                  animate={{
                    y: ['-100%', '200%'],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    delay: i * 0.3,
                    ease: 'linear',
                  }}
                />
              );
            })}

            {[...Array(30)].map((_, i) => {
              const xPosition = Math.random() * 100;
              const yStart = Math.random() * 50;
              const isCyan = i % 2 === 0;

              return (
                <motion.div
                  key={`particle-${i}`}
                  className="absolute w-1 h-1 rounded-full"
                  style={{
                    left: `${xPosition}%`,
                    top: `${yStart}%`,
                    background: isCyan ? 'rgb(6, 182, 212)' : 'rgb(139, 92, 246)',
                    boxShadow: `0 0 8px ${isCyan ? 'rgba(6, 182, 212, 0.8)' : 'rgba(139, 92, 246, 0.8)'}`,
                  }}
                  animate={{
                    y: ['0%', '400%'],
                    opacity: [0, 1, 1, 0],
                  }}
                  transition={{
                    duration: 3 + (Math.random() * 2),
                    repeat: Infinity,
                    delay: Math.random() * 3,
                    ease: 'linear',
                  }}
                />
              );
            })}
          </div>
        </motion.div>
      </div>

      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex items-start justify-center p-2">
          <motion.div
            animate={{
              y: [0, 12, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
            className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
}
