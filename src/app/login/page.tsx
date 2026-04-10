"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Link API dari teman kamu
      const response = await fetch("http://10.10.101.129/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Simpan token di localStorage agar tidak hilang saat refresh
        localStorage.setItem("token", data.token); 
        alert("Login Berhasil! Selamat datang di Spendaily.");
        router.push("/dashboard"); // Pindah ke dashboard
      } else {
        alert("Login Gagal: " + (data.message || "Email atau password salah"));
      }
    } catch (error) {
      alert("Tidak bisa terhubung ke server. Pastikan kamu dan temanmu satu Wi-Fi!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fffbff] flex items-center justify-center p-6 font-['Plus_Jakarta_Sans',_sans-serif]">
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap');
      `}</style>

      <div className="bg-white w-full max-w-md p-10 rounded-[3rem] shadow-[0_20px_50px_rgba(253,181,204,0.3)] border border-[#f5efca]">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-[#8d5367] tracking-tight">Spendaily</h1>
          <p className="text-sm font-medium text-[#3b3824]/50 mt-2">Welcome back, Marshmallow! ✨</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-[11px] font-black uppercase tracking-widest text-[#8d5367] ml-4 mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full px-6 py-4 rounded-2xl bg-[#fbf4d2]/30 border border-transparent focus:border-[#fdb5cc] outline-none transition-all text-[#3b3824] font-semibold"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-[11px] font-black uppercase tracking-widest text-[#8d5367] ml-4 mb-2">Password</label>
            <input 
              type="password" 
              required
              className="w-full px-6 py-4 rounded-2xl bg-[#fbf4d2]/30 border border-transparent focus:border-[#fdb5cc] outline-none transition-all text-[#3b3824] font-semibold"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#8d5367] text-white py-4 rounded-full font-bold shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? "Connecting..." : "Login to Spendaily"}
          </button>
        </form>

        <p className="text-center mt-8 text-xs font-bold text-[#3b3824]/40">
          Don't have an account? <span className="text-[#8d5367] cursor-pointer hover:underline">Ask your friend for access</span>
        </p>
      </div>
    </div>
  );
}