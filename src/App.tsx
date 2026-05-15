/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check,
  AlertCircle,
  Camera,
  CheckCircle2, 
  Lock, 
  Car, 
  FileText, 
  AlertTriangle, 
  Gavel, 
  History, 
  ShieldCheck, 
  Zap, 
  Award,
  ChevronRight,
  Download,
  Calendar,
  MapPin,
  Clock,
  ArrowRight,
  Shield,
  Search,
  ChevronDown,
  TrendingUp,
  Palette,
  Image as ImageIcon
} from 'lucide-react';

// Types and data
interface RecordItem {
  id: string;
  title: string;
  icon: any;
  preview: string;
}

const LOCKED_RECORDS: RecordItem[] = [
  { id: 'accident', title: 'Accident Records', icon: AlertTriangle, preview: '2 Incidents Detected in 2021' },
  { id: 'theft', title: 'Theft Records', icon: ShieldCheck, preview: 'Police Data Logs Restricted' },
  { id: 'auction', title: 'Auction History', icon: Gavel, preview: 'Historical Bid of $14,200 Found' },
  { id: 'mileage', title: 'Mileage Records', icon: Clock, preview: 'Odometer Inconsistency Alert' },
  { id: 'ownership', title: 'Ownership History', icon: History, preview: '3 Previous Registered Owners' },
  { id: 'lien', title: 'Lien / Loan Records', icon: Zap, preview: 'Active Lien Search: 1 Match' },
  { id: 'value', title: 'Market Value', icon: Award, preview: 'Est. Retail: $19,450 (Private)' },
  { id: 'title', title: 'Title Issues', icon: FileText, preview: 'Salvage/Rebuilt Title Check' },
];

export default function App() {
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowNotification(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  const scrollToPricing = () => {
    document.getElementById('pricing-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen font-sans text-neutral-900 bg-[#F5F5F5]">
      {/* Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-accent rounded flex items-center justify-center text-white">
              <Shield size={18} fill="currentColor" />
            </div>
            <span className="font-semibold text-lg tracking-tight">VINScout</span>
          </div>
          <div className="flex items-center gap-6">
            <button 
              onClick={scrollToPricing}
              className="bg-brand-primary text-white text-sm font-medium px-4 py-2 rounded shadow-sm hover:bg-neutral-800 transition-colors"
            >
              Get Full Access
            </button>
          </div>
        </div>
      </header>

      {/* Success Banner */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-emerald-600 overflow-hidden"
          >
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-center gap-3 text-white text-sm font-medium">
              <CheckCircle2 size={18} />
              <span>Records Found for the VIN: 6R08C204294</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Content Centric Data */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main Title & Core Stats */}
          <section className="bg-white rounded-lg border border-neutral-200 overflow-hidden subtle-shadow">
            <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1">
                  <h1 className="text-3xl font-semibold text-neutral-900 tracking-tight">
                    2019 Toyota Highlander
                  </h1>
                  <p className="text-neutral-500 flex items-center gap-2 font-medium">
                    <span className="bg-neutral-100 text-neutral-700 px-2 py-0.5 rounded text-xs font-mono border border-neutral-200 uppercase tracking-tighter">
                      6R08C204294
                    </span>
                    <span className="text-neutral-300">|</span>
                    <span className="text-sm flex items-center gap-1">
                      <MapPin size={14} /> United States
                    </span>
                  </p>
                </div>
                <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100 text-xs font-semibold">
                  <ShieldCheck size={16} />
                  Report Status: Verified
                </div>
              </div>


            </div>
          </section>

          {/* Visual Evidence / Photos */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest flex items-center gap-2">
                <Search size={16} className="text-neutral-500" /> Sales record found
              </h2>
            </div>
            
            <div className="bg-emerald-50 border border-emerald-100 rounded-lg subtle-shadow overflow-hidden">
              <div className="p-4 md:p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white rounded border border-emerald-200 overflow-hidden shadow-sm shrink-0">
                    <img 
                      src="https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=100&auto=format&fit=crop" 
                      alt="Vehicle" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="text-[13px] font-bold text-emerald-800 leading-snug">
                    Previously listed for sale online. Get the full vehicle report to unlock records and available photos.
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                  {[
                    { label: 'Seller:', value: 'Dealership', icon: <Award size={14} /> },
                    { label: 'Images Available:', value: '1', icon: <ImageIcon size={14} /> },
                    { label: 'Sale Records:', value: '3', icon: <FileText size={14} /> },
                    { label: 'Price:', value: '$40,580', icon: <Zap size={14} /> },
                    { label: 'Exterior Color:', value: 'Black', icon: <Palette size={14} /> },
                    { label: 'Odometer:', value: '1 mi/1 km', icon: <Clock size={14} /> },
                  ].map((item) => (
                    <div key={item.label} className="grid grid-cols-[140px_1fr] md:grid-cols-[180px_1fr] items-center gap-2">
                      <div className="flex items-center gap-2 text-emerald-900 font-bold text-[12px]">
                        <span className="text-emerald-500">{item.icon}</span>
                        {item.label}
                      </div>
                      <div className="text-emerald-700 text-[12px] font-semibold">
                        {item.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Record Timeline - The Content Core */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest flex items-center gap-2">
                <History size={16} /> Reveal Records for
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LOCKED_RECORDS.map((record) => (
                <div 
                  key={record.id}
                  onClick={scrollToPricing}
                  className="bg-white border border-neutral-200 rounded-lg p-5 flex items-start gap-4 hover:border-neutral-300 transition-all cursor-pointer group hover:bg-neutral-50"
                >
                  <div className="w-10 h-10 rounded bg-neutral-100 flex items-center justify-center text-neutral-400 shrink-0 group-hover:text-neutral-600 transition-colors">
                    <record.icon size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-sm font-semibold truncate text-neutral-900">{record.title}</h3>
                      <div className="flex items-center gap-1 text-neutral-300 group-hover:text-brand-accent transition-colors">
                        <Lock size={12} />
                      </div>
                    </div>
                    <div className="relative overflow-hidden h-5">
                      <p className="text-xs font-medium text-neutral-400 blur-[3px] select-none whitespace-nowrap">
                        {record.preview}
                      </p>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-white/90" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Market Value Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest flex items-center gap-2">
                <TrendingUp size={16} /> Market Value
              </h2>
            </div>
            
            <div className="bg-white rounded-lg border border-neutral-200 subtle-shadow overflow-hidden">
              <div className="p-6 md:p-8 space-y-8">
                <p className="text-sm text-neutral-500 font-medium leading-relaxed max-w-xl">
                  This is the average price of the vehicle for a private or a dealership sale based on its condition.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                  {[
                    { label: 'Outstanding', private: '$5,587', dealer: '$6,624', active: true },
                    { label: 'Clean', private: '-', dealer: '-', active: false },
                    { label: 'Average', private: '-', dealer: '-', active: false },
                    { label: 'Rough', private: '-', dealer: '-', active: false },
                  ].map((item) => (
                    <div key={item.label} className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className={`text-sm font-bold tracking-tight ${item.active ? 'text-neutral-900 font-bold' : 'text-neutral-400'}`}>
                          {item.label}
                        </span>
                        <div className={`flex-1 h-[1.5px] mt-1 ${item.active ? 'bg-neutral-900/10' : 'bg-neutral-50'}`} />
                      </div>
                      
                      <div className={`space-y-1.5 ${!item.active ? 'opacity-30' : ''}`}>
                        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
                          <span>Private Party:</span>
                          <span className="text-neutral-900 font-bold">{item.private}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-500">
                          <span>Dealer Retail:</span>
                          <span className="text-neutral-900 font-bold">{item.dealer}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column - Purchase / Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          <aside id="pricing-section" className="sticky top-24 space-y-6">
            
            <h2 className="text-sm font-semibold text-neutral-500 tracking-[0.2em] uppercase px-1">Choose Your Package</h2>

            {/* 1. VIP Subscription card */}
            <div className="relative bg-brand-primary text-white rounded-lg px-6 py-8 subtle-shadow overflow-hidden">
              <div className="absolute top-0 right-0 bg-brand-accent text-white text-[10px] font-bold uppercase tracking-widest py-1.5 px-6 rounded-bl-lg">
                Best Value
              </div>
              <div className="absolute -right-4 -bottom-4 text-white/5 pointer-events-none">
                <FileText size={160} strokeWidth={1} />
              </div>
              
              <div className="relative z-10 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-xl text-white leading-none">VIP Subscription</h3>
                    <p className="text-[11px] font-bold text-brand-accent uppercase tracking-[0.15em] mt-2">Unlimited Access</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-bold text-white tabular-nums">$29.99</p>
                    <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mt-1">/ Month</p>
                  </div>
                </div>

                <ul className="space-y-4 py-2 border-t border-white/10">
                  {[
                    'Check unlimited VINs with basic reports that never expire and stay accessible in your account anytime.',
                    'Includes free VIN decoding, recall alerts, upcoming maintenance checks, plus mobile app & member dashboard access.',
                    'Get a lifetime 50% discount on future purchases with early access to upcoming features and exclusive benefits.',
                    'Reports include vehicle specs, auction records, sales history, ownership, usage, accident records, and flood/lemon checks.'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-[13px] font-medium text-neutral-300">
                      <CheckCircle2 size={16} className="text-brand-accent shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-brand-accent hover:bg-emerald-700 text-white font-semibold py-3.5 rounded transition-all active:scale-[0.98] flex items-center justify-center gap-2 group shadow-lg shadow-emerald-900/20">
                  Unlock All Records Now
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                
                <div className="flex justify-center mt-2">
                  <button className="text-[10px] font-bold text-brand-accent uppercase tracking-widest hover:underline transition-all cursor-pointer">
                    Check Sample Report
                  </button>
                </div>
              </div>
            </div>

            {/* 2. Full Report + Sticker card */}
            <div className="bg-white border border-neutral-200 rounded-lg p-6 subtle-shadow space-y-5">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 truncate">
                  <h3 className="font-bold text-sm text-neutral-800">Full Report + Sticker</h3>
                  <span className="text-[9px] bg-neutral-100 text-neutral-500 font-bold px-2 py-0.5 rounded uppercase tracking-wider shrink-0">Single VIN</span>
                </div>
                <p className="font-bold text-lg text-neutral-900">$50.00</p>
              </div>
              
              <div className="flex items-center gap-2 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-100">
                <CheckCircle2 size={14} className="text-emerald-600" />
                <span className="text-[11px] font-bold text-emerald-700">Includes FREE bill of sale</span>
              </div>

              <button className="w-full border-2 border-neutral-900 text-neutral-900 hover:bg-neutral-900 hover:text-white font-bold py-2.5 rounded transition-all text-xs">
                Get the Bundle
              </button>
            </div>

            {/* 3. Vehicle Report Only card */}
            <div className="bg-white border border-neutral-200 rounded-lg p-6 subtle-shadow flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-neutral-500 text-sm">Vehicle Report Only</h3>
                <p className="font-bold text-lg text-neutral-600">$30.00</p>
              </div>
              <button className="w-full border border-neutral-200 text-neutral-400 font-bold py-2 rounded hover:text-neutral-600 hover:border-neutral-300 transition-all text-xs">
                Purchase Report
              </button>
            </div>

            {/* Trust Footer */}
            <div className="bg-white border border-neutral-200 rounded-lg p-5 space-y-4">
              <div className="flex gap-1 text-emerald-600">
                {[1,2,3,4,5].map(i => <Zap key={i} size={14} fill="currentColor" />)}
              </div>
              <p className="text-xs text-neutral-500 font-medium leading-relaxed italic border-l-2 border-emerald-500 pl-3">
                "Finding the exact auction price and photos for my 2019 Highlander saved me $1,800 on the lot price."
              </p>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 bg-neutral-200 rounded-full" />
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Michael R., Verified Buyer</span>
              </div>
            </div>

          </aside>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 py-16 mt-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-brand-accent rounded flex items-center justify-center text-white">
                <Shield size={14} fill="currentColor" />
              </div>
              <span className="font-semibold text-lg tracking-tight">VINScout</span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed font-medium uppercase tracking-widest">
              Vehicle intelligence platform for transparency in the used car market.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">Resources</h4>
            <ul className="text-xs font-medium text-neutral-600 space-y-3">
              <li><button className="hover:text-brand-accent">Sample Report</button></li>
              <li><button className="hover:text-brand-accent">VIN Decoding Guide</button></li>
              <li><button className="hover:text-brand-accent">Safety Ratings</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">Support</h4>
            <ul className="text-xs font-medium text-neutral-600 space-y-3">
              <li><button className="hover:text-brand-accent">Help Center</button></li>
              <li><button className="hover:text-brand-accent">Contact Analyst</button></li>
              <li><button className="hover:text-brand-accent">Refund Policy</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-4">Legal</h4>
            <ul className="text-xs font-medium text-neutral-600 space-y-3">
              <li><button className="hover:text-brand-accent">Terms of Use</button></li>
              <li><button className="hover:text-brand-accent">Privacy Center</button></li>
              <li><button className="hover:text-brand-accent">Data Protection</button></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 mt-16 pt-8 border-t border-neutral-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">© 2024 VINSCOUT DATA SYSTEMS</p>
          <div className="flex gap-6 text-[10px] text-neutral-400 font-bold tracking-widest grayscale opacity-50">
            <span>256-BIT SSL</span>
            <span>PCI COMPLIANT</span>
            <span>CAR DATA PARTNER</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
