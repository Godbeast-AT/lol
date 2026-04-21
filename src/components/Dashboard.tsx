import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  Wallet, 
  TrendingUp, 
  FileText, 
  Download, 
  Star, 
  ChevronRight, 
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertCircle,
  IndianRupee,
  ShoppingCart,
  BarChart3,
  LayoutDashboard,
  Settings,
  LogOut,
  Sparkles
} from 'lucide-react';
import axios from 'axios';
import { Button } from './common';
import { UserProfile, SalesAnalytics, PurchaseHistory } from './dashboard';
import useAuthStore from '../store/authStore';
import usePDFStore from '../store/pdfStore';
import { auth } from '../lib/firebase.ts';

export default function Dashboard() {
  const { user, logout } = useAuthStore();
  const { pdfs: allPDFs, fetchPDFs } = usePDFStore();
  const [activeTab, setActiveTab] = useState<'overview' | 'uploads' | 'purchases' | 'settings'>('overview');
  const [myPurchases, setMyPurchases] = useState<any[]>([]);
  const [mySales, setMySales] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const myUploads = allPDFs.filter(pdf => pdf.seller_id === user?.id);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const token = await auth.currentUser?.getIdToken();
        const headers = { Authorization: `Bearer ${token}` };
        
        const [purchasesRes, salesRes] = await Promise.all([
          axios.get('/api/users/purchases', { headers }),
          axios.get('/api/users/sales', { headers })
        ]);
        
        setMyPurchases(purchasesRes.data);
        setMySales(salesRes.data);
        fetchPDFs();
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user, fetchPDFs]);

  return (
    <div className="flex flex-col min-h-screen w-full p-6 md:p-12 text-white bg-[#020202]">
      <div className="max-w-7xl w-full mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-bold"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Academic Command Center</span>
            </motion.div>
            <h1 className="text-6xl md:text-7xl font-serif italic tracking-tighter">My Dashboard</h1>
            <p className="text-white/40 text-xl font-light italic">Manage your library, track your sales, and monitor your academic impact.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button variant="secondary" className="px-8 py-4 rounded-full border border-white/10 bg-white/5">
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Button>
            <Button variant="danger" onClick={logout} className="px-8 py-4 rounded-full border border-red-500/20 bg-red-500/5">
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </Button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-[400px,1fr] gap-12">
          {/* Sidebar */}
          <aside className="space-y-8">
            <UserProfile user={user} />
            
            <div className="glass p-8 rounded-[40px] border border-white/10 space-y-6 bg-white/5 backdrop-blur-3xl">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-400" />
                Quick Actions
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                  { id: 'uploads', label: 'My Uploads', icon: FileText },
                  { id: 'purchases', label: 'Library', icon: ShoppingCart },
                  { id: 'settings', label: 'Account', icon: Settings }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all group ${
                      activeTab === item.id 
                      ? 'bg-white/10 border-white/20 text-white' 
                      : 'bg-transparent border-transparent text-white/40 hover:bg-white/5 hover:text-white/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`w-5 h-5 transition-colors ${activeTab === item.id ? 'text-orange-400' : 'text-white/20 group-hover:text-white/40'}`} />
                      <span className="font-medium">{item.label}</span>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === item.id ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} />
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Panel */}
          <main className="space-y-12">
            <AnimatePresence mode="wait">
              {activeTab === 'overview' && (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-12"
                >
                  <SalesAnalytics sales={mySales} />
                  <div className="grid md:grid-cols-1 gap-12">
                    <PurchaseHistory purchases={myPurchases} />
                  </div>
                </motion.div>
              )}

              {activeTab === 'uploads' && (
                <motion.div
                  key="uploads"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="glass rounded-[40px] border border-white/10 overflow-hidden bg-white/5 backdrop-blur-3xl"
                >
                  <div className="p-8 border-b border-white/10 flex items-center justify-between">
                    <h3 className="text-2xl font-serif italic text-white">My Uploaded Resources</h3>
                    <Button variant="secondary" className="rounded-full">Upload New</Button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-white/5 border-b border-white/10">
                          <th className="p-8 text-xs uppercase tracking-[0.2em] text-white/40 font-bold">Document</th>
                          <th className="p-8 text-xs uppercase tracking-[0.2em] text-white/40 font-bold text-center">Price</th>
                          <th className="p-8 text-xs uppercase tracking-[0.2em] text-white/40 font-bold text-center">Sales</th>
                          <th className="p-8 text-xs uppercase tracking-[0.2em] text-white/40 font-bold text-center">Status</th>
                          <th className="p-8 text-xs uppercase tracking-[0.2em] text-white/40 font-bold text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {myUploads.map((pdf) => (
                          <tr key={pdf.id} className="hover:bg-white/5 transition-colors group">
                            <td className="p-8">
                              <div className="flex items-center gap-6">
                                <div className="w-12 h-16 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center shadow-inner">
                                  <FileText className="w-6 h-6 text-orange-400" />
                                </div>
                                <div className="space-y-1">
                                  <div className="font-bold text-white text-lg group-hover:text-orange-400 transition-colors">{pdf.title}</div>
                                  <div className="text-[10px] text-white/30 uppercase tracking-widest font-bold">{pdf.category}</div>
                                </div>
                              </div>
                            </td>
                            <td className="p-8 text-center font-light text-xl tracking-tighter text-white/80">₹{pdf.price}</td>
                            <td className="p-8 text-center">
                              <div className="flex flex-col items-center gap-1">
                                <span className="text-lg font-bold text-white">{pdf.download_count}</span>
                                <span className="text-[10px] text-white/30 uppercase tracking-widest">Downloads</span>
                              </div>
                            </td>
                            <td className="p-8 text-center">
                              <span className="px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                                Live
                              </span>
                            </td>
                            <td className="p-8 text-right">
                              <Button variant="ghost" className="w-10 h-10 p-0 rounded-full">
                                <ExternalLink className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}

              {activeTab === 'purchases' && (
                <motion.div
                  key="purchases"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <PurchaseHistory purchases={myPurchases} />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
