import React from 'react';
import { motion } from 'motion/react';
import { User, ShoppingBag, TrendingUp, Star, Clock, FileText, Settings, LogOut, ChevronRight, Download, Eye, DollarSign, Users, Activity } from 'lucide-react';
import { Button } from '../common';
import { PDF } from '../../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const data = [
  { name: 'Mon', sales: 4000, revenue: 2400 },
  { name: 'Tue', sales: 3000, revenue: 1398 },
  { name: 'Wed', sales: 2000, revenue: 9800 },
  { name: 'Thu', sales: 2780, revenue: 3908 },
  { name: 'Fri', sales: 1890, revenue: 4800 },
  { name: 'Sat', sales: 2390, revenue: 3800 },
  { name: 'Sun', sales: 3490, revenue: 4300 },
];

export const UserProfile = ({ user }: { user: any }) => (
  <div className="glass p-8 rounded-[40px] border border-white/10 space-y-8 shadow-2xl">
    <div className="flex items-center gap-6">
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-purple-500 blur-xl opacity-20 group-hover:opacity-40 transition-opacity rounded-full" />
        <div className="relative w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center p-1 overflow-hidden">
          <div className="w-full h-full rounded-full bg-gradient-to-br from-orange-400 to-purple-500 flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
        </div>
      </div>
      <div className="space-y-1">
        <h2 className="text-3xl font-serif italic text-white/90 tracking-tight">{user?.name || 'Rachna Sy'}</h2>
        <p className="text-sm text-white/40 font-light italic">{user?.email || 'rachnasy9@gmail.com'}</p>
        <div className="flex items-center gap-2 pt-2">
          <div className="px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
            Verified Scholar
          </div>
          <div className="px-3 py-1 rounded-full bg-orange-400/10 border border-orange-400/20 text-[10px] font-bold text-orange-400 uppercase tracking-widest">
            Top Seller
          </div>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5">
      <div className="text-center space-y-1">
        <div className="text-2xl font-light text-white/90 tracking-tighter">12</div>
        <div className="text-[10px] text-white/30 uppercase tracking-widest">Uploads</div>
      </div>
      <div className="text-center space-y-1 border-x border-white/5">
        <div className="text-2xl font-light text-white/90 tracking-tighter">48</div>
        <div className="text-[10px] text-white/30 uppercase tracking-widest">Purchases</div>
      </div>
      <div className="text-center space-y-1">
        <div className="text-2xl font-light text-white/90 tracking-tighter">4.9</div>
        <div className="text-[10px] text-white/30 uppercase tracking-widest">Rating</div>
      </div>
    </div>

    <div className="space-y-2 pt-4">
      <Button variant="ghost" className="w-full justify-between group">
        <div className="flex items-center gap-3">
          <Settings className="w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
          <span className="text-sm">Account Settings</span>
        </div>
        <ChevronRight className="w-4 h-4 text-white/20 group-hover:text-white transition-colors" />
      </Button>
      <Button variant="danger" className="w-full justify-between group">
        <div className="flex items-center gap-3">
          <LogOut className="w-4 h-4 text-red-400/60 group-hover:text-red-400 transition-colors" />
          <span className="text-sm">Sign Out</span>
        </div>
      </Button>
    </div>
  </div>
);

export const SalesAnalytics = ({ sales = [] }: { sales?: any[] }) => {
  const totalRevenue = sales.reduce((acc, sale) => acc + (sale.amount || 0), 0);
  const totalSales = sales.length;

  return (
    <div className="glass p-8 rounded-[40px] border border-white/10 space-y-8 shadow-2xl">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-2xl font-serif italic text-white/90 tracking-tight">Sales Analytics</h3>
          <p className="text-sm text-white/40 font-light italic">Your academic impact.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Revenue', value: `₹${totalRevenue}`, icon: DollarSign, color: 'text-emerald-400' },
          { label: 'Total Sales', value: totalSales.toString(), icon: ShoppingBag, color: 'text-orange-400' },
          { label: 'Profile Views', value: 'N/A', icon: Eye, color: 'text-purple-400' },
        ].map((stat, i) => (
          <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/5 space-y-4">
            <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-light text-white/90 tracking-tighter">{stat.value}</div>
              <div className="text-[10px] text-white/30 uppercase tracking-widest">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="h-64 w-full pt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F97316" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#ffffff30', fontSize: 10 }} 
              dy={10}
            />
            <YAxis hide />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1a1a1a', 
                border: '1px solid rgba(255,255,255,0.1)', 
                borderRadius: '16px',
                color: '#fff'
              }} 
            />
            <Area 
              type="monotone" 
              dataKey="sales" 
              stroke="#F97316" 
              fillOpacity={1} 
              fill="url(#colorSales)" 
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const PurchaseHistory = ({ purchases }: { purchases: PDF[] }) => (
  <div className="glass p-8 rounded-[40px] border border-white/10 space-y-8 shadow-2xl">
    <div className="flex items-center justify-between">
      <div className="space-y-1">
        <h3 className="text-2xl font-serif italic text-white/90 tracking-tight">Purchase History</h3>
        <p className="text-sm text-white/40 font-light italic">Your library of academic resources.</p>
      </div>
      <Button variant="ghost" className="text-xs">View All</Button>
    </div>

    <div className="space-y-4">
      {purchases.map((pdf, i) => (
        <motion.div
          key={pdf.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="group flex items-center gap-4 p-4 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all"
        >
          <div className="w-16 h-20 rounded-xl overflow-hidden bg-white/5 border border-white/10">
            <img src={pdf.thumbnail_url || `https://picsum.photos/seed/${pdf.id}/400/600`} alt={pdf.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-1 space-y-1">
            <h4 className="text-sm font-medium text-white/90 line-clamp-1">{pdf.title}</h4>
            <div className="flex items-center gap-3 text-[10px] text-white/40 uppercase tracking-widest">
              <span className="flex items-center gap-1"><User className="w-3 h-3" /> {pdf.seller_name}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(pdf.created_at).toLocaleDateString()}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="w-10 h-10 p-0 rounded-full">
              <Eye className="w-4 h-4" />
            </Button>
            <Button variant="secondary" className="w-10 h-10 p-0 rounded-full">
              <Download className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);
