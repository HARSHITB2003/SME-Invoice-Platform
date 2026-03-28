'use client';
import { useState } from 'react';
import UploadDragDrop from '@/components/UploadDragDrop';
import AnalyticsChart from '@/components/AnalyticsChart';
import { motion, Variants } from 'framer-motion';
import { CheckCircle, Clock, XCircle, ArrowRight } from 'lucide-react';

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const mockInvoices = [
  { id: 'INV-2023-001', client: 'TechFlow Solutions', amount: 45000, date: 'Oct 12, 2023', status: 'financed' },
  { id: 'INV-2023-002', client: 'Global Dynamics', amount: 12500, date: 'Oct 15, 2023', status: 'pending' },
  { id: 'INV-2023-003', client: 'Nexus Retail', amount: 8200, date: 'Oct 18, 2023', status: 'rejected' },
];

const initialMockOffers = [
  { id: 'OFF-8821', invoiceId: 'INV-2023-002', advance: 12000, fee: '2.5%', apy: '18%' },
  { id: 'OFF-8822', invoiceId: 'INV-2023-004', advance: 28500, fee: '1.8%', apy: '14%' },
];

export default function Dashboard() {
  const [offers, setOffers] = useState(
    initialMockOffers.map(o => ({ ...o, uiState: 'idle' as 'idle' | 'processing' | 'secured' }))
  );

  const acceptOffer = async (index: number) => {
    setOffers(current => {
      const next = [...current];
      next[index].uiState = 'processing';
      return next;
    });

    // Simulate blockchain interaction delay
    await new Promise(r => setTimeout(r, 2000));

    setOffers(current => {
      const next = [...current];
      next[index].uiState = 'secured';
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 px-6">
      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-6xl mx-auto flex flex-col gap-8"
      >
        
        <motion.header variants={item} className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back, ACME Corp</h1>
            <p className="text-gray-400">Manage your invoices and access your financing offers.</p>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(16, 185, 129, 0.2)" }}
            className="glass px-6 py-3 rounded-2xl flex items-center gap-4 cursor-default"
          >
            <span className="text-sm font-medium text-gray-400">Available Capital</span>
            <span className="text-2xl font-bold text-[var(--color-accent)]">$124,500</span>
          </motion.div>
        </motion.header>

        <motion.section variants={item} className="mb-8">
          <UploadDragDrop />
        </motion.section>

        <motion.section variants={item} className="mb-12">
          <AnalyticsChart />
        </motion.section>

        <motion.section variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Invoices */}
          <motion.div whileHover={{ y: -5 }} className="glass p-8 rounded-3xl flex flex-col h-full">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-bold text-white">Recent Invoices</h3>
               <button className="text-sm text-[var(--color-primary)] hover:underline">View All</button>
             </div>
             
             <div className="space-y-4 flex-1">
               {mockInvoices.map((inv, idx) => (
                 <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer">
                   <div className="flex items-center gap-4">
                     <div className={`p-2 rounded-full ${inv.status === 'financed' ? 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]' : inv.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                       {inv.status === 'financed' ? <CheckCircle size={20} /> : inv.status === 'pending' ? <Clock size={20} /> : <XCircle size={20} />}
                     </div>
                     <div>
                       <p className="font-semibold text-white">{inv.client}</p>
                       <p className="text-xs text-gray-400">{inv.id} • {inv.date}</p>
                     </div>
                   </div>
                   <div className="text-right">
                     <p className="font-bold text-white">${inv.amount.toLocaleString()}</p>
                     <p className={`text-xs capitalize ${inv.status === 'financed' ? 'text-[var(--color-accent)]' : inv.status === 'pending' ? 'text-yellow-400' : 'text-red-400'}`}>
                       {inv.status}
                     </p>
                   </div>
                 </div>
               ))}
             </div>
          </motion.div>

          {/* Active Offers */}
          <motion.div whileHover={{ y: -5 }} className="glass p-8 rounded-3xl flex flex-col h-full">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-bold text-white">Active AI Financing Offers</h3>
               <span className="px-3 py-1 bg-[var(--color-accent)]/20 text-[var(--color-accent)] text-xs rounded-full font-medium">Auto-Scored</span>
             </div>
             
             <div className="space-y-4 flex-1">
               {offers.map((offer, idx) => (
                 <motion.div whileHover={{ scale: 1.02 }} key={idx} className="p-5 rounded-2xl bg-gradient-to-br from-[var(--color-primary)]/10 to-transparent border border-[var(--color-primary)]/30 hover:border-[var(--color-primary)]/60 transition-all cursor-pointer">
                   <div className="flex justify-between items-start mb-4">
                     <div>
                       <p className="text-xs text-[var(--color-primary)] font-semibold uppercase tracking-wider mb-1">Offer for {offer.invoiceId}</p>
                       <p className="text-2xl font-bold text-white">${offer.advance.toLocaleString()} <span className="text-sm text-gray-400 font-normal">Advance</span></p>
                     </div>
                     <div className="text-right">
                       <p className="text-sm text-white font-medium">{offer.fee} Fee</p>
                       <p className="text-xs text-gray-400">{offer.apy} Est. APY</p>
                     </div>
                   </div>
                   <motion.button 
                     onClick={() => offer.uiState === 'idle' && acceptOffer(idx)}
                     disabled={offer.uiState !== 'idle'}
                     className={`w-full flex justify-center items-center gap-2 py-3 rounded-xl font-medium transition-all shadow-lg ${
                       offer.uiState === 'secured' 
                         ? 'bg-[var(--color-accent)]/20 text-[var(--color-accent)] cursor-default'
                         : offer.uiState === 'processing'
                         ? 'bg-indigo-500/50 text-white cursor-wait'
                         : 'bg-gradient-to-r from-[var(--color-primary)] to-indigo-500 text-white hover:opacity-90 shadow-[var(--color-primary)]/20'
                     }`}
                   >
                     {offer.uiState === 'idle' && (
                       <>Accept & Secure on Blockchain <ArrowRight size={16} /></>
                     )}
                     {offer.uiState === 'processing' && (
                       <><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Securing on Polygon...</>
                     )}
                     {offer.uiState === 'secured' && (
                       <><CheckCircle size={16} /> Verified on Blockchain Hash</>
                     )}
                   </motion.button>
                 </motion.div>
               ))}
             </div>
          </motion.div>
        </motion.section>

      </motion.div>
    </div>
  );
}
