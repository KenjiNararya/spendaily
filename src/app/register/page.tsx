"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  
  // State untuk menampung data input
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: ""
  });

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validasi sederhana: pastikan password cocok
    if (formData.password !== formData.password_confirmation) {
      alert("Password dan Konformasi Password tidak sama!");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://10.10.101.129/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          // Biasanya backend minta password_confirmation juga
          password_confirmation: formData.password_confirmation 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Pendaftaran berhasil! Silakan login.");
        router.push("/login");
      } else {
        alert("Gagal: " + (data.message || "Terjadi kesalahan pada data."));
      }
    } catch (error) {
      alert("Gagal terhubung ke server teman kamu. Cek Wi-Fi!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#fffbff] text-[#3b3824] min-h-screen flex flex-col font-['Plus_Jakarta_Sans',_sans-serif]">
      {/* TopAppBar */}
      <header className="w-full sticky top-0 bg-[#fffbff]/80 backdrop-blur-md flex justify-between items-center px-6 py-4 z-50">
        <div className="font-black text-2xl text-[#8d5367] tracking-tighter">
          Spendaily
        </div>
        <div className="flex items-center gap-4">
          <button className="text-[#4e444b] hover:opacity-80 transition-opacity">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center px-6 py-12 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-[#98f4d9]/30 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-[-5%] left-[-5%] w-80 h-80 bg-[#fdb5cc]/20 rounded-full blur-3xl -z-10"></div>

        <div className="max-w-md w-full">
          {/* Header Section */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-[#98f4d9] rounded-xl shadow-[0_12px_32px_-4px_rgba(59,56,36,0.06)] mb-6">
              <span className="material-symbols-outlined text-[#00725d] text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>savings</span>
            </div>
            <h1 className="text-3xl font-bold text-[#3b3824] tracking-tight leading-tight">
              Join the Bubbly Saving Journey!
            </h1>
            <p className="text-[#68654e] mt-3 text-sm">
              Let's make managing your finances as soft and sweet as a macaron.
            </p>
          </div>

          {/* Registration Form */}
          <form onSubmit={handleRegister} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-[#68654e] px-2">Full Name</label>
              <input 
                required
                className="w-full bg-[#efe9c3] border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-[#fdb5cc] text-[#3b3824] placeholder:text-[#858168] transition-all" 
                placeholder="John Doe" 
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-[#68654e] px-2">Email Address</label>
              <input 
                required
                className="w-full bg-[#efe9c3] border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-[#fdb5cc] text-[#3b3824] placeholder:text-[#858168] transition-all" 
                placeholder="hello@spendaily.com" 
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-[#68654e] px-2">Password</label>
                <input 
                  required
                  className="w-full bg-[#efe9c3] border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-[#fdb5cc] text-[#3b3824] placeholder:text-[#858168] transition-all" 
                  placeholder="••••••••" 
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-[#68654e] px-2">Confirm</label>
                <input 
                  required
                  className="w-full bg-[#efe9c3] border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-[#fdb5cc] text-[#3b3824] placeholder:text-[#858168] transition-all" 
                  placeholder="••••••••" 
                  type="password"
                  value={formData.password_confirmation}
                  onChange={(e) => setFormData({...formData, password_confirmation: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-5 px-8 flex items-center justify-center gap-3 bg-[#8d5367] text-white font-bold rounded-xl shadow-lg hover:scale-[0.98] active:scale-95 transition-all mt-4 group disabled:opacity-50"
            >
              {loading ? "Registering..." : "Register"}
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </form>

          {/* Social Buttons */}
          <div className="flex items-center gap-4 my-10">
            <div className="h-px flex-grow bg-[#bfba9e]/30"></div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#858168]">Or join with</span>
            <div className="h-px flex-grow bg-[#bfba9e]/30"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 py-4 px-6 bg-[#fffae4] rounded-xl border border-[#bfba9e]/10 font-bold text-[#3b3824] hover:bg-[#f5efca] transition-colors active:scale-95">
              <img alt="Google" className="w-5 h-5" src="https://www.google.com/favicon.ico"/>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 py-4 px-6 bg-[#fffae4] rounded-xl border border-[#bfba9e]/10 font-bold text-[#3b3824] hover:bg-[#f5efca] transition-colors active:scale-95">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>phone_iphone</span>
              Apple
            </button>
          </div>

          {/* Footer Link */}
          <div className="mt-12 text-center pb-20">
            <p className="text-[#68654e] text-sm">
              Already a saver? 
              <Link className="text-[#8d5367] font-bold hover:underline underline-offset-4 ml-1" href="/login">
                Log in
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}