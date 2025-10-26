import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Clock, Calendar } from 'lucide-react';

interface StatProps {
  value: number;
  label: string;
  suffix: string;
  prefix: string;
  Icon: React.ElementType;
  gradient: string;
}

function AnimatedStat({ value, label, suffix, prefix, Icon, gradient }: StatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 2000 });
  const [displayedValue, setDisplayedValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      setDisplayedValue(Math.round(latest));
    });
    return unsubscribe;
  }, [springValue]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group relative perspective-1000"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-violet-600/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <motion.div
        whileHover={{ scale: 1.05, rotateY: 5, rotateX: 5 }}
        transition={{ duration: 0.3 }}
        className="relative glassmorphism-strong border border-cyan-500/20 rounded-2xl p-8 hover:border-cyan-500/50 transition-all duration-300 overflow-hidden"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 holographic opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

        <motion.div
          className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400"
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />

        <div className="relative flex flex-col items-center z-10">
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
              boxShadow: [
                '0 0 20px rgba(6, 182, 212, 0.3)',
                '0 0 40px rgba(6, 182, 212, 0.6)',
                '0 0 20px rgba(6, 182, 212, 0.3)',
              ],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className={`relative w-20 h-20 bg-gradient-to-br ${gradient} rounded-full flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/30`}
          >
            <div className="absolute inset-0 bg-white/10 rounded-full animate-ping opacity-75"></div>
            <Icon size={36} className="text-white relative z-10" />
          </motion.div>

          <motion.div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent mb-4 text-glow-sm">
            {prefix}{displayedValue}{suffix}
          </motion.div>

          <p className="text-gray-400 text-lg font-medium text-center group-hover:text-gray-300 transition-colors duration-300">{label}</p>

          <svg className="absolute inset-0 pointer-events-none" width="100%" height="100%">
            <motion.circle
              cx="50%"
              cy="30%"
              r="0"
              stroke="rgba(6, 182, 212, 0.5)"
              strokeWidth="1"
              fill="none"
              animate={{
                r: [0, 80],
                opacity: [0.8, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: 0.5,
              }}
            />
          </svg>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Results() {
  const stats: StatProps[] = [
    {
      value: 68,
      label: 'Faster Response Times',
      suffix: '%',
      prefix: '+',
      Icon: Clock,
      gradient: 'from-cyan-500 to-blue-600',
    },
    {
      value: 120,
      label: 'Monthly Appointments Automated',
      suffix: '+',
      prefix: '',
      Icon: Calendar,
      gradient: 'from-violet-500 to-purple-600',
    },
    {
      value: 75,
      label: 'Reduction in Manual Work',
      suffix: '%',
      prefix: '',
      Icon: TrendingUp,
      gradient: 'from-cyan-500 to-teal-600',
    },
  ];

  return (
    <section id="results" className="relative py-32 bg-slate-950 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900"></div>
      <div className="absolute inset-0 grid-tech-small opacity-20"></div>

      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/20 to-violet-600/20 rounded-full blur-[150px] animate-pulse"></div>
      </div>

      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-px h-20 bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scaleY: [0, 1, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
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
            Automation That Delivers <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Measurable Results</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-violet-600 mx-auto mb-8"></div>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Real impact, backed by data — see what intelligent automation can do for your business
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <AnimatedStat key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
