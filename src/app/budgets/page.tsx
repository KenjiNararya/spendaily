"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';

export default function BudgetsPage() {
  const [budgetData, setBudgetData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetch('/api/budgets');
        const result = await response.json();
        setBudgetData(result);
      } catch (error) { console.error(error); } finally { setLoading(false); }
    };
    getData();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-[#fffbff] font-bold text-[#8d5367]">Synchronizing API...</div>;

  return (
    <div className="bg-[#fffbff] text-[#3b3824] min-h-screen flex font-['Plus_Jakarta_Sans',_sans-serif]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .bubbly-gradient { background: linear-gradient(135deg, #8d5367 0%, #7f475b 100%); }
      `}</style>

      {/* Sidebar Lengkap */}
      <aside className="hidden lg:flex flex-col py-8 px-6 fixed left-0 top-0 h-full bg-[#fbf4d2] rounded-r-[2.5rem] w-64 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-50">
        <div className="mb-10 px-2 flex flex-col gap-1">
          <h1 className="text-xl font-black text-[#8d5367] tracking-tight">Spendaily</h1>
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#8d5367]/60">Hello, Marshmallow!</p>
        </div>

        <nav className="flex-1 space-y-1">
          <NavItem icon="grid_view" label="Dashboard" href="/dashboard" />
          <NavItem icon="account_balance_wallet" label="Budgets" href="/budgets" active />
          <NavItem icon="savings" label="Savings" href="/savings" />
          <NavItem icon="analytics" label="Insights" href="/insights" />
        </nav>

        <div className="mt-auto space-y-4 pt-6 border-t border-[#8d5367]/10">
          <NavItem icon="settings" label="Settings" href="/settings" small />
          <NavItem icon="logout" label="Logout" href="/logout" small />
          <div className="p-4 bg-[#fffbff] rounded-2xl flex items-center gap-3 border border-[#efe9c3]">
            <div className="w-8 h-8 rounded-full bg-[#fdb5cc] flex items-center justify-center font-bold text-[10px] text-[#8d5367]">KN</div>
            <p className="text-[11px] font-bold truncate text-[#8d5367]">Kenji Nararya</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 lg:ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-black text-[#8d5367]">My Budgets</h2>
          <button className="w-10 h-10 rounded-full bg-[#f5efca] text-[#8d5367] flex items-center justify-center">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </header>

        <div className="space-y-8">
          {/* Hero Section */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
            <div className="xl:col-span-8 p-8 bubbly-gradient rounded-[2.5rem] shadow-lg text-white relative overflow-hidden flex flex-col justify-center min-h-[200px]">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-70 mb-1">Total Allocated</p>
              <h3 className="text-4xl font-black tracking-tighter mb-6">${budgetData?.totalAllocated.toLocaleString()}</h3>
              <div className="flex gap-8 border-t border-white/10 pt-4">
                <div><p className="text-[9px] font-bold opacity-60">Used</p><p className="text-lg font-bold">${budgetData?.totalSpent.toLocaleString()}</p></div>
                <div><p className="text-[9px] font-bold opacity-60">Left</p><p className="text-lg font-bold text-[#98f4d9]">${(budgetData?.totalAllocated - budgetData?.totalSpent).toLocaleString()}</p></div>
              </div>
            </div>
            <div className="xl:col-span-4 grid grid-cols-2 xl:grid-cols-1 gap-4">
              <button className="bg-[#98f4d9] rounded-[1.8rem] p-5 flex flex-col items-center justify-center gap-2 text-[#00483a] shadow-sm font-bold"><span className="material-symbols-outlined">add_circle</span>New Budget</button>
              <button className="bg-[#fdb5cc] rounded-[1.8rem] p-5 flex flex-col items-center justify-center gap-2 text-[#4d1e31] shadow-sm font-bold"><span className="material-symbols-outlined">ios_share</span>Export</button>
            </div>
          </section>

          {/* Cards Grid */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {budgetData?.categories.map((cat: any) => (
              <BudgetCard key={cat.id} {...cat} />
            ))}
          </section>
        </div>
      </main>
    </div>
  );
}

// Sub-components
function NavItem({ icon, label, href, active = false, small = false }: any) {
  return (
    <Link href={href} className={`flex items-center gap-3 rounded-full transition-all ${
      small ? 'px-4 py-2 text-[11px] font-bold uppercase tracking-wider' : 'px-6 py-3.5 font-bold text-md'
    } ${active ? 'bg-[#fdb5cc] text-[#8d5367] shadow-sm' : 'text-[#8d5367]/70 hover:bg-[#fdb5cc]/30'}`}>
      <span className="material-symbols-outlined text-[22px]" style={active ? { fontVariationSettings: "'FILL' 1" } : {}}>{icon}</span>
      {label}
    </Link>
  );
}

function BudgetCard({ icon, title, spent, limit, color, barColor }: any) {
  const percentage = Math.min((spent / limit) * 100, 100);
  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-[#f5efca]">
      <div className={`w-11 h-11 ${color} rounded-2xl mb-6 flex items-center justify-center text-white`}><span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{icon}</span></div>
      <h5 className="font-bold text-[#3b3824] mb-1">{title}</h5>
      <div className="flex justify-between items-end mb-3">
        <span className="text-xs font-bold text-slate-400">${spent.toLocaleString()} <span className="font-normal opacity-60">spent</span></span>
        <span className="text-[10px] font-black text-[#8d5367]">{Math.round(percentage)}%</span>
      </div>
      <div className="h-2.5 w-full bg-[#f5efca] rounded-full overflow-hidden">
        <div className={`h-full ${barColor}`} style={{ width: `${percentage}%` }}></div>
      </div>
    </div>
  );
}