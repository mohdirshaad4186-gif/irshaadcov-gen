import Link from "next/link";
import { ArrowRight, CheckCircle, Sparkles, Zap, Shield, Rocket } from "lucide-react";
import { SignInButton, SignedIn, SignedOut } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-950 selection:bg-blue-100 dark:selection:bg-blue-900">
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[25%] -left-[10%] w-[70%] h-[70%] bg-blue-100/50 dark:bg-blue-900/20 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute -bottom-[25%] -right-[10%] w-[70%] h-[70%] bg-indigo-100/50 dark:bg-indigo-900/20 blur-[120px] rounded-full animate-pulse" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 px-6 h-20 flex items-center justify-between glass border-b border-gray-100/50 dark:border-gray-800/50">
        <div className="flex items-center gap-3 font-extrabold text-2xl tracking-tighter">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-500/30">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="gradient-text">CoverLetterGen</span>
        </div>
        <div className="flex items-center gap-4">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="hidden sm:block text-sm font-semibold text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 transition-colors px-4 py-2">
                Login
              </button>
            </SignInButton>
            <SignInButton mode="modal">
              <button className="bg-slate-900 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-slate-800 transition-all shadow-xl hover:shadow-slate-500/20 active:scale-95 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-100">
                Get Started Free
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/30 active:scale-95"
            >
              Dashboard
            </Link>
          </SignedIn>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative flex-1 flex flex-col items-center justify-center text-center px-6 py-24 sm:py-32">
        <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold mb-10 border border-blue-100 dark:border-blue-800 animate-bounce">
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>Powered by GPT-4o & GitHub Models</span>
        </div>

        <h1 className="text-6xl sm:text-8xl font-black tracking-tight mb-8 max-w-5xl leading-[1.1]">
          Generate <span className="gradient-text">viral</span> cover letters in seconds.
        </h1>

        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-3xl leading-relaxed font-medium">
          Stop staring at a blank screen. Our AI crafts personalized, high-converting
          cover letters that highlight your strengths and get you the interview.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <SignedOut>
            <SignInButton mode="modal">
              <button className="group h-14 px-10 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center gap-3 hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/40 hover:scale-105 active:scale-95">
                Generate My Letter
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </SignInButton>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className="group h-14 px-10 rounded-full bg-blue-600 text-white font-bold text-lg flex items-center gap-3 hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/40 hover:scale-105 active:scale-95"
            >
              Back to Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
            </Link>
          </SignedIn>

          <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 font-semibold bg-gray-50 dark:bg-white/5 py-2 px-5 rounded-full border border-gray-100 dark:border-white/10">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>1,000+ Letters Generated Today</span>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid sm:grid-cols-3 gap-8 mt-32 max-w-6xl w-full">
          {[
            { icon: Rocket, title: "Hyper-Fast", desc: "Get a professional letter in under 10 seconds." },
            { icon: Shield, title: "ATS Friendly", desc: "Optimized to pass through tracking systems." },
            { icon: Zap, title: "Personalized", desc: "Tailored specifically to your resume & job." }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl glass text-left hover:-translate-y-2 transition-transform duration-500">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm font-medium">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 text-center text-sm text-gray-500 border-t border-gray-100 dark:border-white/5 relative z-10">
        <div className="flex justify-center gap-8 mb-6 font-semibold">
          <Link href="#" className="hover:text-blue-600 transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-blue-600 transition-colors">Terms</Link>
          <Link href="#" className="hover:text-blue-600 transition-colors">Twitter</Link>
        </div>
        <p className="font-medium">&copy; {new Date().getFullYear()} CoverLetterGen. Crafted for winners.</p>
      </footer>
    </div>
  );
}
