/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Cloud, Server, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-950">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sky-900/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/20 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
              Available for new opportunities
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 leading-[1.1]">
              Welcome to My Portfolio – I am <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400">Darshan Singh Chouhan</span>
            </h1>
            
            <p className="text-xl text-slate-400 mb-8 max-w-xl leading-relaxed">
              <span className="text-white font-medium">DevOps Engineer | AWS Engineer</span> passionate about automating infrastructure, 
              scaling cloud environments, and bridging the gap between development and operations.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-sky-500 hover:bg-sky-600 text-white px-8 h-14 text-lg rounded-xl shadow-lg shadow-sky-500/20 transition-all hover:scale-105"
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-slate-700 text-slate-300 hover:bg-slate-800 px-8 h-14 text-lg rounded-xl transition-all"
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Contact Me
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-6 text-slate-500">
              <div className="flex items-center gap-2">
                <Cloud className="w-5 h-5 text-sky-500/50" />
                <span className="text-sm font-medium">AWS Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Server className="w-5 h-5 text-sky-500/50" />
                <span className="text-sm font-medium">Docker Expert</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-sky-500/50" />
                <span className="text-sm font-medium">K8s Enthusiast</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full aspect-square max-w-[500px] mx-auto">
              {/* Abstract DevOps Illustration */}
              <div className="absolute inset-0 bg-gradient-to-br from-sky-500/20 to-indigo-500/20 rounded-3xl border border-white/10 backdrop-blur-3xl overflow-hidden">
                <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px]" />
                <div className="flex items-center justify-center h-full">
                  <div className="relative">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="w-64 h-64 border-2 border-dashed border-sky-500/30 rounded-full flex items-center justify-center"
                    >
                      <div className="w-48 h-48 border-2 border-dashed border-indigo-500/30 rounded-full" />
                    </motion.div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-sky-500 rounded-full blur-3xl opacity-20 animate-pulse" />
                      <img 
                        src="https://picsum.photos/seed/devops/400/400" 
                        alt="Darshan Chouhan" 
                        className="w-48 h-48 rounded-2xl object-cover border-4 border-slate-900 shadow-2xl relative z-20"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Icons */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl z-30"
              >
                <Cloud className="w-8 h-8 text-sky-400" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -right-6 p-4 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl z-30"
              >
                <Server className="w-8 h-8 text-indigo-400" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
