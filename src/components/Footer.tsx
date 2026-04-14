/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Terminal } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="py-12 bg-slate-950 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Terminal className="w-6 h-6 text-sky-400" />
            <span className="text-lg font-bold tracking-tighter text-white">
              DARSHAN<span className="text-sky-400">.</span>DEV
            </span>
          </div>
          
          <div className="text-slate-500 text-sm">
            &copy; {currentYear} Darshan Singh Chouhan. All rights reserved.
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors text-sm font-medium">Privacy Policy</a>
            <a href="#" className="text-slate-500 hover:text-sky-400 transition-colors text-sm font-medium">Terms of Service</a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-900/50 text-center">
          <p className="text-slate-600 text-xs tracking-widest uppercase">
            Built with React, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
