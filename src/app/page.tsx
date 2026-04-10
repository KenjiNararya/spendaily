"use client";

import React from 'react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="bg-[#fffbff] text-[#3b3824] selection:bg-[#fdb5cc] selection:text-[#653245] font-['Plus_Jakarta_Sans',_sans-serif]">
      {/* Import Fonts & Icons via Global Style atau layout.tsx */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap');
      `}</style>

      {/* Header Navigation */}
      <header className="w-full top-0 sticky bg-[#fffbff]/80 backdrop-blur-md z-50">
        <nav className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-black text-[#8d5367]">Spendaily</div>
          
          <div className="hidden md:flex items-center gap-10">
            <a className="font-bold text-lg tracking-tight text-slate-500 hover:scale-95 transition-transform" href="#">Features</a>
            <a className="font-bold text-lg tracking-tight text-slate-500 hover:scale-95 transition-transform" href="#">Pricing</a>
            <a className="font-bold text-lg tracking-tight text-slate-500 hover:scale-95 transition-transform" href="#">About</a>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="font-bold text-lg tracking-tight text-[#8d5367] hover:scale-95 transition-all">
              Login
            </Link>
            <Link href="/register" className="bg-[#fdb5cc] text-[#653245] px-8 py-3 rounded-xl font-bold text-lg hover:scale-95 transition-all">
              Get Started
            </Link>
            <span className="material-symbols-outlined text-[#8d5367] text-3xl cursor-pointer">account_circle</span>
          </div>
        </nav>
      </header>

      <main className="relative overflow-hidden">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-8 pt-20 pb-32 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1 space-y-8 text-center md:text-left">
            <div className="inline-block px-6 py-2 bg-[#98f4d9] text-[#005d4c] rounded-full font-bold text-sm tracking-widest uppercase">
              Your Finance, Inflatable
            </div>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-[#3b3824] leading-[1.1]">
              Master Your <br/>
              <span className="text-[#8d5367] italic">Daily Spend</span>
            </h1>
            <p className="text-xl text-[#68654e] max-w-lg leading-relaxed font-medium">
              Personal finance shouldn't feel heavy. Track your money with soft bubbles and marshmallow-light insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <Link href="/register" className="bg-[#8d5367] text-white px-10 py-5 rounded-xl font-bold text-xl shadow-[0_12px_32px_-4px_rgba(141,83,103,0.3)] hover:scale-95 transition-all text-center">
                Get Started Free
              </Link>
              <button className="bg-[#efe9c3] text-[#3b3824] px-10 py-5 rounded-xl font-bold text-xl hover:scale-95 transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined">play_circle</span>
                See Magic
              </button>
            </div>
          </div>

          {/* Hero Visuals */}
          <div className="flex-1 relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#a5d8ff] rounded-full blur-[80px] opacity-40"></div>
            <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-[#98f4d9] rounded-full blur-[80px] opacity-40"></div>
            <div className="relative bg-[#fffae4] rounded-xl p-6 shadow-[0_12px_32px_-4px_rgba(0,0,0,0.06)] rotate-2 hover:rotate-0 transition-transform duration-500">
              <img 
                alt="Dashboard Preview" 
                className="rounded-lg w-full h-auto object-cover aspect-[4/3]" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD-h_Ei6YYSg2F1JJR_hd08AqecK4s70044uhRzqEv2GsfMH1fIWWJIoWSJmQ0qP3Vrh5lEfZPUo2Mf9AeptzOJ4hI9niR8lX-4S06_gF-4fL1MNloc9nFbluRMdUdk7sgQN8LoK0yP5GSMlpJj3aPRrwfhl_uWP14ZZNMueAlcODdYQVGUV3pZl_i5TF02kfaXb44duNiChZ1DFTg149UQIG8DZef_X2wq5Es8-zZC7M3LEMf4k-ZfQH8koRPi6MRsI35d3vcH1Njo"
              />
              <div className="absolute -bottom-8 -right-8 bg-[#efe9c3] p-4 rounded-lg shadow-xl max-w-[200px]">
                <div className="flex items-center gap-3 mb-2">
                  <span className="material-symbols-outlined text-[#00725d]" style={{ fontVariationSettings: "'FILL' 1" }}>savings</span>
                  <span className="font-bold text-sm">Goal Reached!</span>
                </div>
                <div className="w-full bg-[#fbf4d2] rounded-full h-3">
                  <div className="bg-[#00725d] w-full h-3 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-[#fffae4] py-32 rounded-t-xl">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col items-center text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-[#3b3824] mb-6">Built for your pocket.</h2>
              <p className="text-[#68654e] max-w-2xl text-lg font-medium">Simple tools that help you save more and worry less. No spreadsheets, just bubbles.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature Cards */}
              {[
                { icon: 'history_edu', title: 'Track Habits', color: 'bg-[#fdb5cc]', tColor: 'text-[#8d5367]', desc: 'Log your daily spends with one tap. Categorize by color and see where your "marshmallows" go.' },
                { icon: 'rocket_launch', title: 'Save for Goals', color: 'bg-[#98f4d9]', tColor: 'text-[#00725d]', desc: 'Set inflatable goals. Watch your savings bubbles grow as you contribute to your future dreams.' },
                { icon: 'insights', title: 'Get Insights', color: 'bg-[#a5d8ff]', tColor: 'text-[#34698c]', desc: "Understand your money through friendly visual reports that don't require an accounting degree." }
              ].map((feat, i) => (
                <div key={i} className="bg-white p-10 rounded-xl hover:translate-y-[-8px] transition-all group">
                  <div className={`w-16 h-16 ${feat.color} rounded-lg flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                    <span className={`material-symbols-outlined ${feat.tColor} text-3xl`}>{feat.icon}</span>
                  </div>
                  <h3 className="text-2xl font-black mb-4">{feat.title}</h3>
                  <p className="text-[#68654e] leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-5xl mx-auto px-8 py-32">
          <div className="bg-[#8d5367] text-white rounded-xl p-16 text-center relative overflow-hidden shadow-[0_32px_64px_-12px_rgba(141,83,103,0.4)]">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
            <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">Ready to float your finances?</h2>
            <p className="text-xl mb-12 text-[#fdb5cc] opacity-90 relative z-10 max-w-2xl mx-auto font-medium">Join 50,000+ users who are mastering their spend with Spendaily.</p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
              <Link href="/register" className="bg-white text-[#8d5367] px-12 py-5 rounded-xl font-extrabold text-xl hover:scale-95 transition-all text-center">
                Get Started Now
              </Link>
              <button className="border-4 border-white/30 text-white px-12 py-5 rounded-xl font-extrabold text-xl hover:scale-95 transition-all backdrop-blur-sm">
                Contact Sales
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#fbf4d2] w-full rounded-t-[3rem]">
        <div className="flex flex-col md:flex-row justify-between items-center px-12 py-10 w-full max-w-7xl mx-auto">
          <div className="text-center md:text-left">
            <div className="text-2xl font-black text-[#8d5367]">Spendaily</div>
            <p className="text-sm tracking-wide uppercase font-bold text-[#8d5367]">© 2026 Spendaily. Keep it Bubbly.</p>
          </div>
          <div className="flex gap-10 mt-6 md:mt-0">
            <a className="text-sm font-bold text-slate-500 hover:text-[#8d5367]" href="#">Privacy</a>
            <a className="text-sm font-bold text-slate-500 hover:text-[#8d5367]" href="#">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}