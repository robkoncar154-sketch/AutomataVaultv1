import { motion } from 'framer-motion';
import { Bot, Brain, Zap, CircuitBoard } from 'lucide-react';

const floatingIcons = [
  { Icon: Bot, delay: 0, color: 'from-cyan-400 to-blue-500' },
  { Icon: Brain, delay: 0.2, color: 'from-violet-400 to-purple-500' },
  { Icon: Zap, delay: 0.4, color: 'from-cyan-400 to-teal-500' },
  { Icon: CircuitBoard, delay: 0.6, color: 'from-violet-400 to-pink-500' },
];

export default function About() {
  return (
    <section id="about" className="relative py-32 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900"></div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Who We <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Are</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-violet-600 mx-auto mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative bg-slate-900/70 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-8 shadow-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-violet-600/10 rounded-2xl"></div>
              <motion.div
                className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500 via-violet-500 to-cyan-500"
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              <p className="relative text-gray-300 text-lg leading-relaxed">
                AutomataVault is a forward-thinking AI automation agency dedicated to transforming business operations through{' '}
                <span className="text-cyan-400 font-semibold">intelligent systems</span>,{' '}
                <span className="text-violet-400 font-semibold">data-driven insights</span>, and{' '}
                <span className="text-cyan-400 font-semibold">next-gen workflow automation</span>.
              </p>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-full opacity-30 blur-3xl"></div>
            </div>
          </motion.div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              {floatingIcons.map(({ Icon, delay, color }, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="group"
                >
                  <motion.div
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: delay * 2,
                    }}
                    className="relative bg-slate-900/70 backdrop-blur-md border border-cyan-500/30 rounded-xl p-8 hover:border-cyan-500/60 transition-all duration-300 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-violet-600/0 group-hover:from-cyan-500/15 group-hover:to-violet-600/15 rounded-xl transition-all duration-300"></div>
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background: 'radial-gradient(circle at center, rgba(6, 182, 212, 0.1) 0%, transparent 70%)',
                      }}
                    />
                    <div className={`relative w-16 h-16 mx-auto bg-gradient-to-br ${color} rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300`}>
                      <Icon size={32} className="text-white" />
                    </div>
                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-25 blur-xl rounded-xl`}></div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
