"use client";

import React from 'react';
import Link from 'next/link';

export default function SavingsAnalysis() {
  return (
    <div className="bg-[#fffbff] text-[#3b3824] min-h-screen flex overflow-hidden font-['Plus_Jakarta_Sans',_sans-serif]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
        .marshmallow-shadow { box-shadow: 0 12px 32px -4px rgba(59, 56, 36, 0.06); }
      `}</style>

      {/* --- SideNavBar --- */}
      <aside className="fixed left-0 top-0 h-full w-64 flex flex-col py-8 z-40 bg-[#fffbff] rounded-r-[3rem] shadow-[0_12px_32px_-4px_rgba(0,0,0,0.06)]">
        <div className="px-8 mb-10">
          <h1 className="text-xl font-bold text-[#8d5367] tracking-tight">Finance Buddy</h1>
          <p className="text-xs text-[#68654e]/70 font-medium">The Marshmallow View</p>
        </div>

        <nav className="flex-grow space-y-2">
          {/* Semua Button Putih Bersih (Tanpa Background Pink/Hijau) */}
          <Link href="/dashboard" className="flex items-center gap-3 text-[#4a4c56] px-6 py-3 mx-2 hover:bg-[#98f4d9]/20 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[24px]">dashboard</span>
            <span className="text-base font-semibold">Dashboard</span>
          </Link>

          <Link href="/budgets" className="flex items-center gap-3 text-[#4a4c56] px-6 py-3 mx-2 hover:bg-[#98f4d9]/20 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[24px]">account_balance_wallet</span>
            <span className="text-base font-semibold">Budgets</span>
          </Link>

          <Link href="/savings" className="flex items-center gap-3 text-[#4a4c56] px-6 py-3 mx-2 hover:bg-[#98f4d9]/20 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[24px]">savings</span>
            <span className="text-base font-semibold">Savings</span>
          </Link>
          
          <Link href="/insights" className="flex items-center gap-3 text-[#4a4c56] px-6 py-3 mx-2 hover:bg-[#98f4d9]/20 rounded-full transition-all duration-200">
            <span className="material-symbols-outlined text-[24px]">query_stats</span>
            <span className="text-base font-semibold">Insights</span>
          </Link>
        </nav>

        {/* Profile Card & Settings (Sesuai Gambar 1) */}
        <div className="px-4 mt-auto space-y-4">
          <div className="bg-white rounded-[2rem] p-4 flex items-center gap-3 border border-[#efe9c3] shadow-sm">
            <div className="w-12 h-12 rounded-full bg-[#fdb5cc] flex items-center justify-center text-[#8d5367] font-bold text-lg">
              KN
            </div>
            <div>
              <p className="text-sm font-bold text-[#653245]">Kenji Nararya</p>
              <p className="text-[9px] font-bold text-[#bfba9e] tracking-tighter">PRO SAVER</p>
            </div>
          </div>
          <div className="px-4 space-y-4 pb-4">
            <button className="flex items-center gap-3 text-[#bfba9e] hover:text-[#8d5367] transition-colors w-full group">
              <span className="material-symbols-outlined text-2xl">settings</span>
              <span className="text-xs font-bold uppercase tracking-widest">Settings</span>
            </button>
            <button className="flex items-center gap-3 text-[#bfba9e] hover:text-[#8d5367] transition-colors w-full group">
              <span className="material-symbols-outlined text-2xl rotate-180">logout</span>
              <span className="text-xs font-bold uppercase tracking-widest">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* --- Main Content --- */}
      <main className="ml-64 flex-1 h-screen overflow-y-auto bg-[#fffae4] p-8">
        {/* Header (Sesuai Gambar 2 & 4) */}
        <header className="flex justify-between items-center w-full px-6 py-4 mb-8">
          <h2 className="text-lg font-bold tracking-tight text-[#8d5367]">Savings Analysis</h2>
          <div className="flex items-center gap-4">
            <button className="w-10 h-10 rounded-full bg-[#f5efca] flex items-center justify-center text-[#8d5367]">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="w-10 h-10 rounded-full bg-white p-0.5 shadow-sm">
              <div className="w-full h-full rounded-full bg-[#fdb5cc] flex items-center justify-center text-[#8d5367] font-bold text-xs border border-white">
                KN
              </div>
            </div>
          </div>
        </header>

        {/* --- INI ISI KONTENNYA (Bento Grid) --- */}
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-8">
          
          {/* 1. Monthly Spend Flow (Line Chart) */}
          <section className="col-span-12 lg:col-span-8 bg-white rounded-xl p-8 marshmallow-shadow relative overflow-hidden">
            <div className="flex justify-between items-end mb-8 relative z-10">
              <div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#68654e] mb-2">Monthly Spend Flow</h3>
                <p className="text-4xl font-bold tracking-tight">$3,420.<span className="text-2xl text-[#68654e]/40">50</span></p>
              </div>
              <span className="bg-[#98f4d9] text-[#00483a] px-4 py-1 rounded-full text-sm font-bold">-12% vs last month</span>
            </div>
            {/* Chart Sederhana */}
            <div className="h-64 w-full relative mt-12">
              <svg className="w-full h-full" viewBox="0 0 800 200">
                <path d="M0,150 C100,160 150,50 250,80 C350,110 400,20 500,60 C600,100 700,140 800,130 L800,200 L0,200 Z" fill="#fdb5cc" fillOpacity="0.2"></path>
                <path d="M0,150 C100,160 150,50 250,80 C350,110 400,20 500,60 C600,100 700,140 800,130" fill="none" stroke="#8d5367" strokeWidth="4" strokeLinecap="round"></path>
              </svg>
            </div>
          </section>

          {/* 2. Peak Spending Dates */}
          <section className="col-span-12 lg:col-span-4 bg-[#efe9c3] rounded-xl p-6 marshmallow-shadow h-full">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#68654e] mb-6">Peak Spending Dates</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-lg">
                <div className="w-12 h-12 rounded-full bg-[#fdb5cc] flex items-center justify-center text-[#8d5367]">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <div><p className="font-bold">Payday Rush</p></div>
                <div className="ml-auto font-bold text-[#c12048]">$840</div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white/50 rounded-lg">
                <div className="w-12 h-12 rounded-full bg-[#98f4d9] flex items-center justify-center text-[#00725d]">
                  <span className="material-symbols-outlined">weekend</span>
                </div>
                <div><p className="font-bold">Weekend Bloom</p></div>
                <div className="ml-auto font-bold text-[#3b3824]">$310</div>
              </div>
            </div>
          </section>

          {/* 3. Time Spikes Analysis */}
          <section className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-6">
            <div className="bg-[#f5efca] rounded-xl p-6 marshmallow-shadow flex flex-col justify-between">
              <span className="material-symbols-outlined text-4xl text-[#8d5367]">coffee</span>
              <div>
                <p className="text-xl font-bold leading-tight">Late Night Coffee Spikes</p>
                <p className="text-sm text-[#68654e]">Most activity at 11:30 PM</p>
              </div>
            </div>
            <div className="bg-[#a5d8ff] text-[#003853] rounded-xl p-6 marshmallow-shadow flex flex-col justify-between">
              <span className="material-symbols-outlined text-4xl">auto_awesome</span>
              <div>
                <p className="text-xl font-bold leading-tight">Lunch Hour Splurges</p>
                <p className="text-sm opacity-80">Increased 15% this week</p>
              </div>
            </div>
          </section>

          {/* 4. Smart Recommendation */}
          <section className="col-span-12 lg:col-span-5 bg-[#00725d] text-white rounded-xl p-8 marshmallow-shadow flex flex-col justify-center">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#98f4d9] mb-4">Smart Recommendation</h3>
            <p className="text-2xl font-bold leading-snug mb-6">You could save an extra $120/mo.</p>
            <button className="bg-[#98f4d9] text-[#00483a] px-6 py-4 rounded-full font-bold">Set Limit</button>
          </section>

        </div>
      </main>
    </div>
  );
}