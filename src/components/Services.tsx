import { motion } from 'framer-motion';
import { Workflow, MessageSquare, TrendingUp, Settings } from 'lucide-react';

const services = [
  {
    Icon: MessageSquare,
    title: 'AI Customer Support',
    description: 'Scale your support team with intelligent chatbots that resolve issues instantly.',
    gradient: 'from-cyan-500 to-blue-600',
    shadowColor: 'shadow-cyan-500/50',
  },
  {
    Icon: TrendingUp,
    title: 'CRM Integrations',
    description: 'Seamlessly connect your sales data and automate follow-ups.',
    gradient: 'from-violet-500 to-purple-600',
    shadowColor: 'shadow-violet-500/50',
  },
  {
    Icon: Workflow,
    title: 'Appointment Automation',
    description: 'AI-driven scheduling that keeps your pipeline full.',
    gradient: 'from-cyan-500 to-teal-600',
    shadowColor: 'shadow-cyan-500/50',
  },
  {
    Icon: Settings,
    title: 'Website Builds',
    description: 'Smart, responsive websites optimized for conversions — built to adapt, learn, and grow.',
    gradient: 'from-violet-500 to-pink-600',
    shadowColor: 'shadow-violet-500/50',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-32 bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"></div>
      <div className="absolute inset-0 grid-tech opacity-30"></div>

      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-50"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Core <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-violet-600 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Intelligent automation solutions designed to transform your business operations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative perspective-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 to-violet-600/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <motion.div
                whileHover={{
                  y: -10,
                  rotateX: 5,
                  rotateY: 5,
                  scale: 1.02,
                }}
                transition={{ duration: 0.3 }}
                className="relative h-full glassmorphism border border-cyan-500/30 rounded-2xl p-8 hover:border-cyan-500/60 transition-all duration-300 overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="absolute inset-0 holographic opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>

                <motion.div
                  className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"
                  animate={{
                    x: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
                <motion.div
                  className="absolute bottom-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-violet-500/50 to-transparent"
                  animate={{
                    y: ['-100%', '100%'],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: 1.5,
                  }}
                />

                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-cyan-400/5 to-transparent opacity-0 group-hover:opacity-100"
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 100%'],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatType: 'reverse',
                  }}
                />

                <div className="relative z-10">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.15 }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className={`relative w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-6 shadow-lg ${service.shadowColor} group-hover:shadow-2xl transition-all duration-300`}
                  >
                    <div className="absolute inset-0 bg-white/20 rounded-xl animate-pulse-glow opacity-0 group-hover:opacity-100"></div>
                    <service.Icon size={28} className="text-white relative z-10" />
                  </motion.div>

                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300">
                    {service.title}
                  </h3>

                  <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                    {service.description}
                  </p>

                  <motion.div
                    className={`h-1 bg-gradient-to-r ${service.gradient} rounded-full mt-6`}
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                    style={{ transformOrigin: 'left' }}
                  ></motion.div>

                  <div className="absolute -right-2 -bottom-2 w-20 h-20 bg-gradient-to-br from-cyan-500/10 to-violet-600/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
