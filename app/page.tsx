"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Toaster } from "react-hot-toast";
import ShortenerForm from "@/components/ShortenerForm";
import UrlList from "@/components/UrlList";
import { Zap, Shield, BarChart3 } from "lucide-react";

export default function Home() {
  const [urls, setUrls] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    const fetchUrls = async () => {
      try {
        const res = await fetch("/api/shorten");
        const data = await res.json();
        if (isMounted && Array.isArray(data)) {
          setUrls(data);
        }
      } catch (error) {
        console.error("Failed to fetch URLs");
      }
    };
    fetchUrls();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSuccess = (newUrl: any) => {
    setUrls((prev) => {
      const exists = prev.find((u) => u.id === newUrl.id);
      if (exists) return prev;
      return [newUrl, ...prev].slice(0, 10);
    });
  };

  return (
    <main className="min-h-screen bg-[#F9FAFB] text-zinc-900 selection:bg-emerald-100 selection:text-emerald-900">
      <Toaster position="bottom-center" />

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-40">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-200 rounded-full blur-3xl mix-blend-multiply animate-blob" />
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-200 rounded-full blur-3xl mix-blend-multiply animate-blob animation-delay-2000" />
        </div>

        <div className="relative container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-6 border border-emerald-100">
              <Zap className="h-3 w-3 fill-emerald-700" />
              Fast & Reliable
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-zinc-900 to-zinc-600">
              Shorten your links,
              <br />
              <span className="text-emerald-600">expand your reach.</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto mb-12">
              SwiftLink makes it easy to create short, memorable URLs for your
              business, social media, or personal use.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <ShortenerForm onSuccess={handleSuccess} />
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 pb-24">
        <UrlList urls={urls} />

        <div className="mt-32 grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="p-8 bg-white rounded-3xl border border-zinc-100 shadow-sm">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
              <Zap className="h-6 w-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
            <p className="text-zinc-500 leading-relaxed">
              Redirects happen in milliseconds, ensuring your users never have
              to wait.
            </p>
          </div>
          <div className="p-8 bg-white rounded-3xl border border-zinc-100 shadow-sm">
            <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Secure & Private</h3>
            <p className="text-zinc-500 leading-relaxed">
              We don&apos;t track personal data. Your links are safe and your
              privacy is respected.
            </p>
          </div>
          <div className="p-8 bg-white rounded-3xl border border-zinc-100 shadow-sm">
            <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center mb-6">
              <BarChart3 className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold mb-3">Simple Analytics</h3>
            <p className="text-zinc-500 leading-relaxed">
              Track how many times your links are clicked with our built-in
              click counter.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-zinc-100 py-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-zinc-400">
            © 2026 SwiftLink. Built with Next.js & Prisma.
          </p>
        </div>
      </footer>
    </main>
  );
}
