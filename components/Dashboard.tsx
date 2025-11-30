
import React, { useState } from 'react';
import { Package, Settings, LogOut, LayoutDashboard, ShoppingBag, CreditCard, TrendingUp, Users, AlertCircle, ArrowUpRight } from 'lucide-react';
import { Page, Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { logout } from '../store/authSlice';
import { setCurrentPage } from '../store/uiSlice';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface DashboardProps {
  onNavigate: (page: Page) => void;
  lang: Language;
}

const data = [
  { name: 'Jan', uv: 4000, pv: 2400, amt: 2400 },
  { name: 'Feb', uv: 3000, pv: 1398, amt: 2210 },
  { name: 'Mar', uv: 2000, pv: 9800, amt: 2290 },
  { name: 'Apr', uv: 2780, pv: 3908, amt: 2000 },
  { name: 'May', uv: 1890, pv: 4800, amt: 2181 },
  { name: 'Jun', uv: 2390, pv: 3800, amt: 2500 },
  { name: 'Jul', uv: 3490, pv: 4300, amt: 2100 },
];

const pieData = [
  { name: 'Audio', value: 400 },
  { name: 'Wearables', value: 300 },
  { name: 'Accessories', value: 300 },
  { name: 'Services', value: 200 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

const Dashboard: React.FC<DashboardProps> = ({ onNavigate, lang }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state: RootState) => state.auth);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'settings'>('overview');
  const t = TRANSLATIONS[lang].dashboard;

  const handleLogout = () => {
    dispatch(logout());
    dispatch(setCurrentPage(Page.HOME));
  };

  const stats = [
    { label: t.totalOrders, value: '1,284', icon: ShoppingBag, change: '+12%', trend: 'up' },
    { label: t.totalSpent, value: '$42,450', icon: CreditCard, change: '+8.2%', trend: 'up' },
    { label: t.activeShipments, value: '24', icon: Package, change: '-2%', trend: 'down' },
    { label: 'New Customers', value: '342', icon: Users, change: '+18%', trend: 'up' }
  ];

  const orders = [
    { id: '#VX-9928', date: 'Oct 24, 2025', item: 'VEXON ONE', status: t.status.delivered, price: '$499', customer: 'Alice Freeman' },
    { id: '#VX-9929', date: 'Nov 02, 2025', item: 'ECLIPSE VRX', status: t.status.shipped, price: '$899', customer: 'Bob Smith' },
    { id: '#VX-9930', date: 'Nov 15, 2025', item: 'NEBULA OS', status: t.status.processing, price: '$99', customer: 'Charlie Davis' },
    { id: '#VX-9931', date: 'Nov 18, 2025', item: 'STUDIO PRO', status: t.status.processing, price: '$349', customer: 'Dana Lee' },
    { id: '#VX-9932', date: 'Nov 20, 2025', item: 'WATCH ULTRA', status: t.status.shipped, price: '$799', customer: 'Evan Wright' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1800px] mx-auto animate-fade-up">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar */}
        <div className="lg:col-span-2">
           <div className="bg-surface dark:bg-[#111] border border-border dark:border-white/5 rounded-3xl p-6 sticky top-32">
              <div className="flex flex-col items-center text-center gap-4 mb-8 pb-8 border-b border-border dark:border-white/5">
                 <div className="w-20 h-20 rounded-full bg-accent/20 overflow-hidden ring-4 ring-background dark:ring-[#111]">
                    <img src={user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100"} className="w-full h-full object-cover" />
                 </div>
                 <div>
                    <h3 className="font-bold text-primary dark:text-white">{user?.name || 'User'}</h3>
                    <p className="text-xs text-secondary uppercase tracking-wider font-mono">{user?.role || 'Guest'}</p>
                 </div>
              </div>

              <nav className="space-y-2">
                 {[
                   { id: 'overview', label: t.overview, icon: LayoutDashboard },
                   { id: 'orders', label: t.myOrders, icon: Package },
                   { id: 'settings', label: t.settings, icon: Settings },
                 ].map((item) => (
                   <button
                     key={item.id}
                     onClick={() => setActiveTab(item.id as any)}
                     className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-sm font-medium ${
                       activeTab === item.id 
                         ? 'bg-primary text-white dark:bg-white dark:text-black shadow-lg' 
                         : 'text-secondary hover:bg-surface dark:hover:bg-white/5 hover:text-primary dark:hover:text-white'
                     }`}
                   >
                     <item.icon size={18} />
                     {item.label}
                   </button>
                 ))}
                 
                 <div className="pt-8 mt-8 border-t border-border dark:border-white/5">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-500/10 transition-colors text-sm font-medium"
                    >
                       <LogOut size={18} />
                       {t.signOut}
                    </button>
                 </div>
              </nav>
           </div>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-10">
           
           {/* OVERVIEW TAB */}
           {activeTab === 'overview' && (
             <div className="space-y-8 animate-fade-up">
                
                <div className="flex justify-between items-end">
                   <div>
                      <h1 className="text-3xl font-light text-primary dark:text-white mb-2">{t.overview}</h1>
                      <p className="text-secondary text-sm">Welcome back to your command center.</p>
                   </div>
                   <button className="px-4 py-2 bg-surface dark:bg-white/5 rounded-full text-xs font-bold uppercase tracking-widest text-primary dark:text-white hover:bg-accent hover:text-white transition-colors">
                      Download Report
                   </button>
                </div>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                   {stats.map((stat) => (
                      <div key={stat.label} className="bg-surface dark:bg-[#111] border border-border dark:border-white/5 rounded-[2rem] p-6 hover:border-accent/50 transition-colors group">
                         <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-2xl bg-background dark:bg-black flex items-center justify-center text-primary dark:text-white group-hover:bg-accent group-hover:text-white transition-colors">
                               <stat.icon size={20} />
                            </div>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ${stat.trend === 'up' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                               {stat.change}
                            </span>
                         </div>
                         <p className="text-3xl font-bold text-primary dark:text-white mb-1">{stat.value}</p>
                         <p className="text-secondary text-xs font-mono uppercase tracking-wider">{stat.label}</p>
                      </div>
                   ))}
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                   {/* Main Revenue Chart */}
                   <div className="lg:col-span-2 bg-surface dark:bg-[#111] border border-border dark:border-white/5 rounded-[2rem] p-8 min-h-[400px]">
                      <h3 className="text-lg font-bold text-primary dark:text-white mb-6 flex items-center gap-2">
                         <TrendingUp size={18} className="text-accent" />
                         Revenue Analytics
                      </h3>
                      <div className="h-[300px] w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                               <defs>
                                  <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
                                     <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                     <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                  </linearGradient>
                               </defs>
                               <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} opacity={0.3} />
                               <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} dy={10} />
                               <YAxis axisLine={false} tickLine={false} tick={{fill: '#888', fontSize: 12}} />
                               <Tooltip 
                                  contentStyle={{ backgroundColor: '#000', border: '1px solid #333', borderRadius: '12px', color: '#fff' }}
                                  itemStyle={{ color: '#fff' }}
                               />
                               <Area type="monotone" dataKey="pv" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorPv)" />
                            </AreaChart>
                         </ResponsiveContainer>
                      </div>
                   </div>

                   {/* Category Distribution Pie Chart */}
                   <div className="bg-surface dark:bg-[#111] border border-border dark:border-white/5 rounded-[2rem] p-8">
                      <h3 className="text-lg font-bold text-primary dark:text-white mb-6">Sales by Category</h3>
                      <div className="h-[250px] w-full relative">
                         <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                               <Pie
                                  data={pieData}
                                  innerRadius={60}
                                  outerRadius={80}
                                  paddingAngle={5}
                                  dataKey="value"
                               >
                                  {pieData.map((entry, index) => (
                                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                  ))}
                               </Pie>
                               <Tooltip contentStyle={{ backgroundColor: '#000', borderRadius: '8px' }} />
                            </PieChart>
                         </ResponsiveContainer>
                         {/* Center Text */}
                         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="text-center">
                               <p className="text-2xl font-bold text-white">4.2k</p>
                               <p className="text-[10px] text-gray-400 uppercase">Sales</p>
                            </div>
                         </div>
                      </div>
                      <div className="space-y-3 mt-4">
                         {pieData.map((item, idx) => (
                            <div key={item.name} className="flex justify-between items-center text-sm">
                               <div className="flex items-center gap-2">
                                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                                  <span className="text-secondary">{item.name}</span>
                               </div>
                               <span className="font-bold text-primary dark:text-white">{Math.round((item.value / 1200) * 100)}%</span>
                            </div>
                         ))}
                      </div>
                   </div>
                </div>

                {/* Recent Orders Table */}
                <div className="bg-surface dark:bg-[#111] border border-border dark:border-white/5 rounded-[2rem] p-8">
                   <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold text-primary dark:text-white">{t.recentActivity}</h3>
                      <button className="text-xs text-accent uppercase font-bold hover:underline flex items-center gap-1">
                        {t.viewAll}
                        <ArrowUpRight size={14} />
                      </button>
                   </div>
                   <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                         <thead>
                            <tr className="border-b border-border dark:border-white/5 text-xs font-mono text-secondary uppercase">
                               <th className="py-4 font-normal pl-4">Order ID</th>
                               <th className="py-4 font-normal">Customer</th>
                               <th className="py-4 font-normal">Product</th>
                               <th className="py-4 font-normal">Status</th>
                               <th className="py-4 font-normal text-right pr-4">Amount</th>
                            </tr>
                         </thead>
                         <tbody className="text-sm">
                            {orders.map((order) => (
                               <tr key={order.id} className="border-b border-border dark:border-white/5 last:border-0 hover:bg-background dark:hover:bg-black/50 transition-colors group">
                                  <td className="py-4 pl-4 font-mono text-primary dark:text-white">{order.id}</td>
                                  <td className="py-4 text-secondary">{order.customer}</td>
                                  <td className="py-4 font-bold text-primary dark:text-white">{order.item}</td>
                                  <td className="py-4">
                                     <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
                                       order.status === t.status.delivered ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                                       order.status === t.status.shipped ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20'
                                     }`}>
                                        {order.status}
                                     </span>
                                  </td>
                                  <td className="py-4 text-right pr-4 font-mono text-primary dark:text-white">{order.price}</td>
                               </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                </div>
             </div>
           )}

           {/* ORDERS TAB */}
           {activeTab === 'orders' && (
              <div className="space-y-8 animate-fade-up">
                 <h1 className="text-3xl font-light text-primary dark:text-white">{t.orderHistory}</h1>
                 {/* Reusing table logic for full view */}
                 <div className="bg-surface dark:bg-[#111] border border-border dark:border-white/5 rounded-[2rem] p-8">
                    <p className="text-secondary">Displaying all 1,284 orders...</p>
                 </div>
              </div>
           )}

           {/* SETTINGS TAB */}
           {activeTab === 'settings' && (
              <div className="space-y-8 animate-fade-up">
                 <h1 className="text-3xl font-light text-primary dark:text-white">{t.accountSettings}</h1>
                 
                 <div className="bg-surface dark:bg-[#111] border border-border dark:border-white/5 rounded-[2rem] p-8 space-y-8 max-w-2xl">
                    <div>
                       <h3 className="text-lg font-bold text-primary dark:text-white mb-4">{t.profileInfo}</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                             <label className="block text-xs font-mono text-secondary uppercase mb-2">Full Name</label>
                             <input type="text" defaultValue={user?.name} className="w-full bg-background dark:bg-black border border-border dark:border-white/10 rounded-xl px-4 py-3 text-primary dark:text-white focus:border-accent outline-none" />
                          </div>
                          <div>
                             <label className="block text-xs font-mono text-secondary uppercase mb-2">Email</label>
                             <input type="email" defaultValue={user?.email} className="w-full bg-background dark:bg-black border border-border dark:border-white/10 rounded-xl px-4 py-3 text-primary dark:text-white focus:border-accent outline-none" />
                          </div>
                       </div>
                    </div>
                    
                    <div className="pt-4">
                       <button className="px-8 py-3 bg-primary dark:bg-white text-background dark:text-black rounded-xl font-bold text-sm uppercase tracking-widest hover:opacity-90">
                          {t.saveChanges}
                       </button>
                    </div>
                 </div>
              </div>
           )}

        </div>

      </div>
    </div>
  );
};

export default Dashboard;
