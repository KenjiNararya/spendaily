"use client";

import React from 'react';
import Link from 'next/link';

export default function InsightsPage() {
  return (
    <div className="bg-[#fffbff] text-[#3b3824] min-h-screen flex overflow-hidden font-['Plus_Jakarta_Sans',_sans-serif]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        
        .material-symbols-outlined {
          font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        .marshmallow-shadow { 
          box-shadow: 0 12px 32px -4px rgba(59, 56, 36, 0.08); 
        }
      `}</style>

      {/* --- SideNavBar (Putih Solid & Marshmallow Shadow) --- */}
      <aside className="fixed left-0 top-0 h-full w-64 flex flex-col py-8 z-40 bg-[#fffbff] rounded-r-[3rem] shadow-[0_12px_32px_-4px_rgba(0,0,0,0.06)] border-r border-[#efe9c3]/30">
        <div className="px-8 mb-10">
          <h1 className="text-xl font-bold text-[#8d5367] tracking-tight">Finance Buddy</h1>
          <p className="text-xs font-semibold text-[#68654e] uppercase tracking-widest mt-1">The Marshmallow View</p>
        </div>

        <nav className="flex-grow space-y-3 px-4">
          <Link href="/dashboard" className="flex items-center gap-3 bg-white text-[#4a4c56] px-6 py-3 rounded-full marshmallow-shadow border border-[#efe9c3]/30 hover:scale-105 transition-all">
            <span className="material-symbols-outlined text-[24px]">dashboard</span>
            <span className="text-sm font-bold">Dashboard</span>
          </Link>

          <Link href="/budgets" className="flex items-center gap-3 bg-white text-[#4a4c56] px-6 py-3 rounded-full marshmallow-shadow border border-[#efe9c3]/30 hover:scale-105 transition-all">
            <span className="material-symbols-outlined text-[24px]">account_balance_wallet</span>
            <span className="text-sm font-bold">Budgets</span>
          </Link>

          <Link href="/savings" className="flex items-center gap-3 bg-white text-[#4a4c56] px-6 py-3 rounded-full marshmallow-shadow border border-[#efe9c3]/30 hover:scale-105 transition-all">
            <span className="material-symbols-outlined text-[24px]">savings</span>
            <span className="text-sm font-bold">Savings</span>
          </Link>
          
          <Link href="/insights" className="flex items-center gap-3 bg-[#fdb5cc] text-[#8d5367] rounded-full px-6 py-3 scale-95 transition-all shadow-sm">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>insights</span>
            <span className="text-sm font-bold">Insights</span>
          </Link>
        </nav>

        <div className="px-4 mt-auto space-y-6">
          <div className="bg-white rounded-[2rem] p-4 flex items-center gap-3 marshmallow-shadow border border-[#efe9c3]/50 mx-2">
            <div className="w-12 h-12 rounded-full bg-[#fdb5cc] flex items-center justify-center text-[#8d5367] font-bold text-lg">KN</div>
            <div>
              <p className="text-sm font-bold text-[#653245]">Kenji Nararya</p>
              <p className="text-[9px] font-bold text-[#bfba9e] tracking-tighter uppercase">PRO SAVER</p>
            </div>
          </div>

          <div className="px-2 space-y-3 pb-4">
            <button className="flex items-center gap-4 bg-white text-[#bfba9e] hover:text-[#8d5367] px-6 py-3 rounded-2xl marshmallow-shadow border border-[#efe9c3]/30 w-full transition-all group">
              <span className="material-symbols-outlined text-[22px]">settings</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">SETTINGS</span>
            </button>
            <button className="flex items-center gap-4 bg-white text-[#bfba9e] hover:text-[#8d5367] px-6 py-3 rounded-2xl marshmallow-shadow border border-[#efe9c3]/30 w-full transition-all group">
              <span className="material-symbols-outlined text-[22px] rotate-180">logout</span>
              <span className="text-[10px] font-bold uppercase tracking-widest">LOGOUT</span>
            </button>
          </div>
        </div>
      </aside>

      {/* --- Main Content (Isi yang Hilang Tadi) --- */}
      <main className="ml-64 flex-1 h-screen overflow-y-auto bg-[#fffae4] p-8">
        <div className="max-w-6xl mx-auto space-y-8 pb-12">
          
          {/* Header */}
          <header className="flex justify-between items-center mb-10">
            <div>
              <span className="text-[10px] text-[#00725d] font-black tracking-[0.2em] uppercase">Visual Analysis</span>
              <h1 className="text-4xl font-extrabold text-[#3b3824] tracking-tight mt-1">Savings Insights</h1>
            </div>
            <div className="flex items-center gap-4">
              <button className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#8d5367] marshmallow-shadow border border-[#efe9c3]/50">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <div className="w-12 h-12 rounded-full bg-white p-1 marshmallow-shadow border border-[#efe9c3]/50">
                <div className="w-full h-full rounded-full bg-[#fdb5cc] flex items-center justify-center text-[#8d5367] font-bold text-xs">KN</div>
              </div>
            </div>
          </header>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Spending Dynamics */}
            <section className="lg:col-span-8 bg-white rounded-[3rem] p-10 relative overflow-hidden flex flex-col min-h-[520px] marshmallow-shadow">
              <div className="flex justify-between items-start mb-8 z-10">
                <div>
                  <h3 className="text-2xl font-bold text-[#3b3824]">Spending Dynamics</h3>
                  <p className="text-[#68654e] text-sm">Your category volume over the last 30 days</p>
                </div>
                <span className="material-symbols-outlined text-[#7f475b] p-3 bg-[#fdb5cc] rounded-full">bubble_chart</span>
              </div>
              
              <div className="flex-1 relative flex items-center justify-center">
                <div className="w-[190px] h-[190px] bg-[#fdb5cc]/40 rounded-full flex flex-col items-center justify-center text-[#653245] p-6 text-center transform hover:scale-105 transition-transform cursor-pointer shadow-sm">
                  <span className="text-xs font-bold uppercase tracking-wider mb-1">Dining</span>
                  <span className="text-4xl font-black">$840</span>
                </div>
                <div className="absolute top-4 right-12 w-[130px] h-[130px] bg-[#98f4d9]/50 rounded-full flex flex-col items-center justify-center text-[#00483a] p-4 text-center transform hover:scale-105 transition-transform cursor-pointer shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Health</span>
                  <span className="text-2xl font-black">$320</span>
                </div>
                <div className="absolute bottom-4 left-12 w-[150px] h-[150px] bg-[#a5d8ff]/50 rounded-full flex flex-col items-center justify-center text-[#0d4c6d] p-4 text-center transform hover:scale-105 transition-transform cursor-pointer shadow-sm">
                  <span className="text-[10px] font-bold uppercase tracking-wider">Travel</span>
                  <span className="text-3xl font-black">$510</span>
                </div>
              </div>
            </section>

            {/* Top Spends & Alert */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <section className="bg-[#fdb5cc] rounded-[3rem] p-8 flex-1 flex flex-col justify-between marshmallow-shadow">
                <div>
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-bold text-[#653245]">Top Spends</h3>
                    <span className="bg-[#8d5367] text-white text-[9px] px-3 py-1 rounded-full uppercase font-bold">This Week</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center p-5 bg-white/40 rounded-3xl">
                      <div className="flex items-center gap-4">
                        <span className="material-symbols-outlined text-[#8d5367]">shopping_bag</span>
                        <span className="font-bold text-sm text-[#653245]">Retail Therapy</span>
                      </div>
                      <span className="font-black text-[#653245]">$452</span>
                    </div>
                  </div>
                </div>
                <div className="mt-8 p-6 bg-[#7f475b] rounded-[2rem] text-white shadow-lg">
                  <p className="text-lg font-bold mb-1 leading-tight">Control the Impulse</p>
                  <p className="text-[11px] opacity-80 leading-relaxed">Wait 24 hours before any retail purchase over $50. You'll save ~$1,200/year!</p>
                </div>
              </section>
            </div>

            {/* Time of Day Heat Map */}
            <section className="lg:col-span-12 bg-[#fbf4d2] rounded-[3rem] p-10 marshmallow-shadow">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h3 className="text-2xl font-bold text-[#3b3824]">Time of Day</h3>
                  <p className="text-[#68654e] text-sm">When your wallet feels most active</p>
                </div>
                <div className="flex gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#00725d]"></div>
                    <span className="text-[10px] font-bold uppercase text-[#68654e]">Low</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#8d5367]"></div>
                    <span className="text-[10px] font-bold uppercase text-[#68654e]">Spike</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
                {['Dawn', 'Day', 'Evening', 'Night', 'Midnight'].map((label, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-4 group cursor-default">
                    <div className="w-full h-36 bg-white/40 rounded-full flex items-center justify-center border border-white/50 marshmallow-shadow transition-all group-hover:scale-105">
                       <span className="text-[#8d5367] font-black text-2xl">{idx === 2 ? '45%' : '15%'}</span>
                    </div>
                    <span className="text-xs font-bold text-[#3b3824] uppercase tracking-widest">{label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Savings Tip Footer */}
          <footer className="flex justify-center mt-6">
            <div className="max-w-2xl bg-[#98f4d9] p-8 rounded-[2.5rem] relative overflow-hidden flex items-center gap-8 marshmallow-shadow border border-[#00725d]/10">
              <span className="material-symbols-outlined text-5xl text-[#00725d]" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
              <p className="text-xl font-bold text-[#00483a] leading-tight">Switch to bi-weekly automatic transfers to trick your brain into saving 10% more!</p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}