import { motion } from 'framer-motion';
import { Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { Icon: Linkedin, href: '#', label: 'LinkedIn' },
    { Icon: Twitter, href: '#', label: 'Twitter' },
    { Icon: Github, href: '#', label: 'GitHub' },
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-cyan-500/20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-950"></div>
      <div className="absolute inset-0 grid-tech-small opacity-10"></div>

      <motion.div
        className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
        animate={{
          x: ['-100%', '100%'],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      <div className="relative z-10 container mx-auto px-6 py-12">
        <div className="flex flex-col items-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center space-x-3"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-violet-600 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/50">
              <span className="text-white font-bold text-2xl">AV</span>
            </div>
            <div className="text-left">
              <span className="text-white font-bold text-2xl tracking-tight block">AutomataVault</span>
              <span className="text-cyan-400 text-sm">Engineered by Intelligence</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex gap-6"
          >
            {socialLinks.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                href={href}
                aria-label={label}
                className="w-12 h-12 bg-slate-900/50 backdrop-blur-sm border border-cyan-500/20 rounded-lg flex items-center justify-center hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 group"
              >
                <Icon size={20} className="text-gray-400 group-hover:text-cyan-400 transition-colors duration-300" />
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-violet-600/20 blur-lg rounded-lg"></div>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 text-sm text-gray-400"
          >
            <a href="#about" className="hover:text-cyan-400 transition-colors duration-300">
              About
            </a>
            <span className="text-gray-600">•</span>
            <a href="#services" className="hover:text-cyan-400 transition-colors duration-300">
              Services
            </a>
            <span className="text-gray-600">•</span>
            <a href="#" className="hover:text-cyan-400 transition-colors duration-300">
              Blog
            </a>
            <span className="text-gray-600">•</span>
            <a href="#contact" className="hover:text-cyan-400 transition-colors duration-300">
              Contact
            </a>
            <span className="text-gray-600">•</span>
            <a href="#" className="hover:text-cyan-400 transition-colors duration-300">
              Privacy Policy
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"
          ></motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-gray-500 text-sm text-center"
          >
            © {currentYear} AutomataVault. All rights reserved. Engineered by Intelligence.
          </motion.p>
        </div>
      </div>
    </footer>
  );
}
