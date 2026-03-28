'use client';

import { useState } from 'react';
import { UploadCloud, File, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function UploadDragDrop() {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'processing' | 'done'>('idle');

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const simulateUpload = async () => {
    if (!file) return;
    setStatus('uploading');
    await new Promise(r => setTimeout(r, 1500));
    setStatus('processing');
    await new Promise(r => setTimeout(r, 2000));
    setStatus('done');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="w-full max-w-2xl mx-auto mt-8"
    >
      <motion.div 
        whileHover={status === 'idle' ? { scale: 1.02 } : {}}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative glass border-2 border-dashed rounded-[2rem] p-16 text-center transition-all ${
          isDragging ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/10 scale-105' : 'border-gray-600 hover:border-gray-400'
        }`}
      >
        <AnimatePresence mode="wait">
        {status === 'idle' && (
          <motion.div 
            key="idle"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center"
          >
            <motion.div 
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="p-5 bg-gray-800/50 rounded-2xl mb-5 shadow-lg"
            >
              <UploadCloud size={48} className="text-[var(--color-primary)]" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-2">Upload Invoice</h3>
            <p className="text-gray-400 mb-8 max-w-sm">Drag and drop your PDF or Image here, or click to browse files from your computer.</p>
            {file && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-4 p-4 bg-gray-900/80 rounded-xl w-full text-left mb-8 border border-white/5"
              >
                <File className="text-[var(--color-primary)]" size={28} />
                <span className="text-sm truncate font-medium text-gray-200 flex-1">{file.name}</span>
              </motion.div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              <motion.button 
                whileHover={file ? { scale: 1.05, boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)" } : {}}
                whileTap={file ? { scale: 0.95 } : {}}
                onClick={file ? simulateUpload : undefined}
                className={`px-8 py-4 rounded-xl font-bold text-lg transition-all ${
                  file ? 'bg-gradient-to-r from-[var(--color-primary)] to-indigo-500 text-white shadow-lg' : 'bg-gray-800/80 text-gray-500 cursor-not-allowed'
                }`}
              >
                {file ? 'Process Invoice Securely' : 'Select Invoice File'}
              </motion.button>
              
              {!file && (
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    const demoFile = new window.File(["demo"], "Acme_Q3_Supply_Invoice_#8204.pdf", { type: "application/pdf" });
                    setFile(demoFile);
                  }}
                  className="px-8 py-4 rounded-xl font-bold text-lg glass text-[var(--color-accent)] border border-[var(--color-accent)]/20 hover:border-[var(--color-accent)]/50 transition-all"
                >
                  Load Demo Invoice
                </motion.button>
              )}
            </div>
          </motion.div>
        )}

        {status === 'uploading' && (
          <motion.div 
            key="uploading"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center py-10"
          >
            <div className="h-14 w-14 border-4 border-[var(--color-primary)]/20 border-t-[var(--color-primary)] rounded-full animate-spin mb-6"></div>
            <h3 className="text-xl font-medium text-white shadow-black/50 drop-shadow-md pb-1">Encrypting & Uploading...</h3>
          </motion.div>
        )}

        {status === 'processing' && (
          <motion.div 
            key="processing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center py-10"
          >
            <div className="flex space-x-3 mb-6">
              <div className="h-4 w-4 bg-[var(--color-accent)] rounded-full animate-bounce shadow-[0_0_15px_rgba(16,185,129,0.5)]"></div>
              <div className="h-4 w-4 bg-[var(--color-accent)] rounded-full animate-bounce shadow-[0_0_15px_rgba(16,185,129,0.5)]" style={{ animationDelay: '0.1s' }}></div>
              <div className="h-4 w-4 bg-[var(--color-accent)] rounded-full animate-bounce shadow-[0_0_15px_rgba(16,185,129,0.5)]" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <h3 className="text-xl font-medium text-white drop-shadow-md">AI Extracting & Risk Scoring...</h3>
            <p className="text-gray-400 mt-2">Checking payment history & hashing to blockchain.</p>
          </motion.div>
        )}

        {status === 'done' && (
          <motion.div 
            key="done"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200, damping: 20 } }}
            className="flex flex-col items-center py-8"
          >
            <motion.div
              initial={{ rotate: -90, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              <CheckCircle size={64} className="text-[var(--color-accent)] mb-6 drop-shadow-[0_0_20px_rgba(16,185,129,0.6)]" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-3">Financing Pre-Approved!</h3>
            <p className="text-gray-400 mb-8 max-w-sm">Smart contract successfully generated. Navigate to dashboard to accept the offer.</p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {setFile(null); setStatus('idle');}}
              className="px-8 py-3 glass border border-white/10 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
            >
              Upload Another Invoice
            </motion.button>
          </motion.div>
        )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
