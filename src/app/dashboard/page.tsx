"use client";

import React from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="bg-white text-[#3b3824] min-h-screen flex font-['Plus_Jakarta_Sans',_sans-serif]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        
        .material-symbols-outlined { 
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; 
        }
        
        body { 
          background-color: #ffffff !important; 
          margin: 0;
        }

        /* Menghilangkan scrollbar sidebar agar tetap estetik */
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Sidebar - Fix Scroll & Warna Cream #fbf4d2 */}
      <aside className="hidden lg:flex flex-col py-8 px-6 fixed left-0 top-0 h-full bg-[#fbf4d2] rounded-r-[2.5rem] w-64 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-50 overflow-y-auto scrollbar-hide">
        <div className="px-4 mb-10 flex-shrink-0">
          <h1 className="text-xl font-black text-[#8d5367] tracking-tight">Spendaily</h1>
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#8d5367]/60 mt-1">Marshmallow Saver</p>
        </div>
        
        <nav className="flex-1 space-y-2">
          <NavItem icon="grid_view" label="Dashboard" href="/dashboard" active />
          <NavItem icon="account_balance_wallet" label="Budgets" href="/budgets" />
          <NavItem icon="savings" label="Savings" href="/savings" />
          <NavItem icon="analytics" label="Insights" href="/insights" />
        </nav>

        {/* Profile & Logout Section - Bottom Sidebar */}
        <div className="mt-auto space-y-4 pt-6 border-t border-[#8d5367]/10 flex-shrink-0">
          <div className="p-4 bg-white/50 rounded-2xl flex items-center gap-3 border border-[#efe9c3]">
             <div className="w-10 h-10 rounded-full bg-[#fdb5cc] flex items-center justify-center font-bold text-[#8d5367]">KN</div>
             <div className="overflow-hidden">
               <p className="text-xs font-black truncate text-[#8d5367]">Kenji Nararya</p>
               <p className="text-[8px] font-bold opacity-50 uppercase tracking-tighter">Pro Saver</p>
             </div>
          </div>
          <NavItem icon="settings" label="Settings" href="/settings" small />
          <NavItem icon="logout" label="Logout" href="/logout" small />
        </div>
      </aside>

      {/* Main Content Area - Background Putih */}
      <main className="flex-1 lg:ml-64 bg-white min-h-screen">
        <header className="px-10 py-8 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-40">
          <div>
            <h2 className="text-3xl font-black text-[#8d5367]">Hello, Marshmallow!</h2>
            <p className="text-sm font-medium text-[#3b3824]/50">Ready to balance your bubbly life?</p>
          </div>
          <div className="flex gap-4">
             <button className="w-12 h-12 rounded-full bg-[#f5efca] text-[#8d5367] flex items-center justify-center shadow-sm">
               <span className="material-symbols-outlined">notifications</span>
             </button>
             <div className="w-12 h-12 rounded-full bg-[#fdb5cc] border-4 border-white shadow-md flex items-center justify-center font-bold text-[#8d5367]">KN</div>
          </div>
        </header>

        <div className="px-10 pb-20 space-y-10 max-w-7xl mx-auto">
          {/* Section 1: Balance & Goals */}
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 lg:col-span-8 bg-[#fdb5cc] p-10 rounded-[3rem] shadow-lg text-[#4d1e31] relative overflow-hidden min-h-[280px] flex flex-col justify-between">
              <div className="relative z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Total Live Balance</p>
                <h3 className="text-6xl font-black mt-2 tracking-tighter">$4,250.60</h3>
              </div>
              <div className="bg-white/40 backdrop-blur-md self-start px-6 py-2 rounded-full text-xs font-black relative z-10">+12.5% this month</div>
              <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/20 rounded-full blur-3xl"></div>
            </div>

            <div className="col-span-12 lg:col-span-4 bg-[#f5efca] p-8 rounded-[3rem] border border-[#efe9c3]">
              <h4 className="font-black text-lg mb-6 text-[#3b3824]">Savings Goals</h4>
              <div className="space-y-5">
                <GoalItem label="New Laptop" progress={85} color="bg-[#00725d]" />
                <GoalItem label="Tokyo Trip" progress={42} color="bg-[#34698c]" />
                <GoalItem label="Emergency Fund" progress={60} color="bg-[#8d5367]" />
              </div>
            </div>
          </div>

          {/* Section 2: Habit Breakdown */}
          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-12 md:col-span-6 bg-[#98f4d9]/20 p-8 rounded-[3rem] border border-[#98f4d9]/10">
              <div className="flex items-center gap-3 mb-6 text-[#00483a]">
                <span className="material-symbols-outlined">thumb_up</span>
                <h4 className="font-black text-xl">Good Habits</h4>
              </div>
              <div className="space-y-4">
                <HabitItem icon="restaurant" title="Home Cooking" desc="Saved $120 this week" trend="+15%" positive />
                <HabitItem icon="directions_bike" title="Commute Savings" desc="4 days active" trend="+8%" positive />
              </div>
            </div>

            <div className="col-span-12 md:col-span-6 bg-[#fdb5cc]/10 p-8 rounded-[3rem] border border-[#fdb5cc]/10">
              <div className="flex items-center gap-3 mb-6 text-[#4d1e31]">
                <span className="material-symbols-outlined">thumb_down</span>
                <h4 className="font-black text-xl">Bad Habits</h4>
              </div>
              <div className="space-y-4">
                <HabitItem icon="coffee" title="Cafe Spends" desc="Over budget by $45" trend="-22%" />
                <HabitItem icon="shopping_bag" title="Impulse Buys" desc="3 items this week" trend="-12%" />
              </div>
            </div>
          </div>

          {/* Section 3: Recent Activity - Warna Cream #fbf4d2 */}
          <section className="bg-[#fbf4d2] p-10 rounded-[3rem] shadow-sm border border-[#efe9c3]">
            <div className="flex justify-between items-center mb-8 px-2">
              <h4 className="text-2xl font-black text-[#3b3824]">Recent Activity</h4>
              <button className="text-[#8d5367] font-bold text-sm hover:underline">View Statement</button>
            </div>
            <div className="space-y-3">
              <TransactionItem icon="shopping_cart" title="Whole Foods Market" type="Grocery" time="Today, 12:45 PM" amount="-$142.20" color="bg-[#a5d8ff]" />
              <TransactionItem icon="payments" title="Monthly Salary" type="Income" time="Yesterday" amount="+$4,200.00" color="bg-[#98f4d9]" isIncome />
              <TransactionItem icon="fitness_center" title="Iron Paradise Gym" type="Subscription" time="Oct 24" amount="-$65.00" color="bg-[#fdb5cc]" />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

// Sub-components untuk Navigasi Sidebar
function NavItem({ icon, label, href, active = false, small = false }: any) {
  return (
    <Link href={href} className={`flex items-center gap-4 rounded-full transition-all ${
      small ? 'px-6 py-2 text-[10px] font-black uppercase tracking-widest' : 'px-6 py-4 font-bold text-md'
    } ${active ? 'bg-[#fdb5cc] text-[#8d5367] shadow-md' : 'text-[#8d5367]/60 hover:bg-[#fdb5cc]/20'}`}>
      <span className="material-symbols-outlined" style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>{icon}</span>
      {label}
    </Link>
  );
}

// Sub-components untuk Progress Goals
function GoalItem({ label, progress, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[11px] font-black uppercase tracking-wider text-[#3b3824]/60">
        <span>{label}</span>
        <span>{progress}%</span>
      </div>
      <div className="h-4 w-full bg-white/80 rounded-full overflow-hidden p-1">
        <div className={`h-full ${color} rounded-full transition-all duration-700`} style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
}

// Sub-components untuk Habit Items
function HabitItem({ icon, title, desc, trend, positive = false }: any) {
  return (
    <div className="bg-white p-5 rounded-[1.5rem] flex items-center justify-between shadow-sm border border-[#f5efca]/50">
      <div className="flex items-center gap-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${positive ? 'bg-[#98f4d9]/50 text-[#00725d]' : 'bg-[#fdb5cc]/50 text-[#8d5367]'}`}>
          <span className="material-symbols-outlined text-lg">{icon}</span>
        </div>
        <div>
          <p className="font-black text-sm text-[#3b3824]">{title}</p>
          <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter">{desc}</p>
        </div>
      </div>
      <span className={`font-black text-sm ${positive ? 'text-[#00725d]' : 'text-[#8d5367]'}`}>{trend}</span>
    </div>
  );
}

// Sub-components untuk Transaction List
function TransactionItem({ icon, title, type, time, amount, color, isIncome = false }: any) {
  return (
    <div className="flex items-center justify-between p-5 bg-white/60 rounded-[2rem] border border-transparent hover:border-[#f5efca] hover:bg-white transition-all group">
      <div className="flex items-center gap-5">
        <div className={`w-14 h-14 rounded-2xl ${color} flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
          <span className="material-symbols-outlined text-2xl text-white" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span>
        </div>
        <div>
          <p className="text-lg font-black text-[#3b3824]">{title}</p>
          <p className="text-[10px] font-bold text-[#3b3824]/40 uppercase tracking-[0.15em]">{type} • {time}</p>
        </div>
      </div>
      <div className="text-right">
        <p className={`text-xl font-black ${isIncome ? 'text-[#00725d]' : 'text-[#3b3824]'}`}>{amount}</p>
        <div className={`text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded mt-1 ${isIncome ? 'bg-[#98f4d9] text-[#00725d]' : 'bg-slate-100 text-slate-400'}`}>
          {isIncome ? 'Received' : 'Success'}
        </div>
      </div>
    </div>
  );
}