'use client';

import { motion, Variants } from 'framer-motion';
import { ArrowRight, FileText, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-between overflow-x-hidden pt-32 pb-16">
      {/* Subtle Background Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[var(--color-primary)] opacity-15 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-[var(--color-accent)] opacity-10 blur-[120px] pointer-events-none" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="z-10 w-full max-w-7xl px-6 flex flex-col items-center"
      >
        <motion.div variants={itemVariants} className="text-center space-y-8">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center px-5 py-2.5 rounded-full glass text-sm font-medium text-[var(--color-primary)] mb-4 cursor-default shadow-lg shadow-[var(--color-primary)]/10"
          >
            <span className="flex h-2.5 w-2.5 rounded-full bg-[var(--color-primary)] mr-3 animate-pulse"></span>
            Financing the Future of SMEs
          </motion.div>
          
          <motion.h1 
            variants={itemVariants} 
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white via-gray-200 to-gray-500 pb-2"
          >
            Turn unpaid invoices into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-purple-400">instant capital.</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="mt-6 text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto font-light">
            Upload your invoices. Our AI verifies them instantly and secures your financing on the blockchain. 
            Get funded in minutes, not days.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-12 flex flex-col sm:flex-row gap-6 justify-center pt-8">
            <Link href="/dashboard">
              <motion.button 
                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(99, 102, 241, 0.5)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-[var(--color-primary)] to-indigo-600 text-white rounded-2xl font-bold flex items-center justify-center gap-3 transition-all w-full sm:w-auto overflow-hidden relative group text-lg"
              >
                <span className="absolute inset-0 w-full h-full bg-white/20 -skew-x-12 -translate-x-full group-hover:animate-shimmer" />
                Get Started <ArrowRight size={22} className="group-hover:translate-x-1.5 transition-transform" />
              </motion.button>
            </Link>
            <Link href="/dashboard">
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass text-white rounded-2xl font-bold w-full sm:w-auto text-lg hover:border-white/20 transition-all"
              >
                View Dashboard
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Feature Grid with scroll animations */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-8 w-full"
        >
          {[
            { icon: Zap, color: "var(--color-primary)", title: "AI-Powered Validation", desc: "Instant OCR and fraud detection ensures your invoices are processed in seconds." },
            { icon: Shield, color: "var(--color-accent)", title: "Blockchain Security", desc: "Immutable verification hashes stored on-chain to prevent duplication and ensure transparency." },
            { icon: FileText, color: "#ec4899", title: "Smart Dashboard", desc: "Track funding status, accept offers, and monitor cash flow trends in real-time." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              variants={itemVariants}
              whileHover={{ y: -12, scale: 1.03, transition: { type: "spring", stiffness: 300, damping: 15 } }}
              className="glass p-8 md:p-10 rounded-3xl flex flex-col items-start relative overflow-hidden group cursor-default"
            >
              {/* Decorative Corner Glow */}
              <div 
                 className="absolute top-0 right-0 w-40 h-40 opacity-10 rounded-bl-full translate-x-12 -translate-y-12 group-hover:scale-150 transition-transform duration-700 ease-out" 
                 style={{ backgroundColor: feature.color }} 
              />
              <div className={`p-4 rounded-2xl mb-6 shadow-lg`} style={{ backgroundColor: `${feature.color}20`, color: feature.color }}>
                <feature.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed text-lg">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </main>
  );
}
