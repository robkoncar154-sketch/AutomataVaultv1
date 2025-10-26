import { motion } from 'framer-motion';
import { Phone, FileText, Rocket, TrendingUp } from 'lucide-react';

const steps = [
  {
    Icon: Phone,
    title: 'Discovery Call',
    description: 'Identify automation opportunities.',
    number: '01',
  },
  {
    Icon: FileText,
    title: 'Blueprint',
    description: 'Design your AI integration strategy.',
    number: '02',
  },
  {
    Icon: Rocket,
    title: 'Deployment',
    description: 'Implement and optimize your systems.',
    number: '03',
  },
  {
    Icon: TrendingUp,
    title: 'Continuous Improvement',
    description: 'Enhancements powered by data.',
    number: '04',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-32 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>

      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-cyan-500/10 to-violet-600/10 rounded-full blur-[150px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            How It <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Works</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-violet-600 mx-auto mb-8"></div>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            A streamlined process designed to transform your operations in four strategic steps
          </p>
        </motion.div>

        <div className="max-w-7xl mx-auto">
          <div className="hidden lg:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="h-full bg-gradient-to-r from-cyan-500 via-violet-500 to-cyan-500"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative"
              >
                <div className="relative group">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="relative bg-slate-950/70 backdrop-blur-md border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-500/60 transition-all duration-300 overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 to-violet-600/0 group-hover:from-cyan-500/10 group-hover:to-violet-600/10 rounded-2xl transition-all duration-500"></div>

                    <motion.div
                      className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-violet-600/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />

                    <div className="relative space-y-6">
                      <div className="flex items-start justify-between">
                        <div className={`w-16 h-16 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/30`}>
                          <step.Icon size={28} className="text-white" />
                        </div>
                        <span className="text-6xl font-bold text-cyan-500/10 group-hover:text-cyan-500/20 transition-colors">
                          {step.number}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300">
                          {step.title}
                        </h3>
                        <p className="text-gray-400 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>

                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2 + 0.4 }}
                        className="w-8 h-0.5 bg-gradient-to-r from-cyan-500 to-violet-500"
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-center mt-16"
          >
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(6, 182, 212, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-600 rounded-lg text-white font-semibold shadow-lg shadow-cyan-500/40 transition-all duration-300"
            >
              Book Your Free Discovery Call
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
