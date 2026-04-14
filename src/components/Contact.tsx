/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Get In Touch
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-sky-500 mx-auto rounded-full"
          />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            Ready to automate your infrastructure or have a question? Drop me a message 
            and I'll get back to you as soon as possible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">Contact Information</h3>
              <p className="text-slate-400">
                Feel free to reach out through any of these channels. I'm usually 
                available for a quick chat during business hours.
              </p>
            </div>

            <div className="space-y-4">
              <a href="mailto:darshanchouhan47@gmail.com" className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/30 transition-all group">
                <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Email</p>
                  <p className="text-white font-medium">darshanchouhan47@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/30 transition-all group">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Phone</p>
                  <p className="text-white font-medium">+91 89622 59326</p>
                </div>
              </div>

              <div className="flex gap-4">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/30 transition-all group">
                  <Linkedin className="w-6 h-6 text-slate-400 group-hover:text-sky-400 transition-colors" />
                  <span className="text-slate-400 group-hover:text-white transition-colors font-medium">LinkedIn</span>
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-3 p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-500/30 transition-all group">
                  <Github className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
                  <span className="text-slate-400 group-hover:text-white transition-colors font-medium">GitHub</span>
                </a>
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Send className="w-24 h-24 rotate-12" />
              </div>
              <h4 className="text-xl font-bold text-white mb-2 relative z-10">Let's Work Together</h4>
              <p className="text-slate-400 relative z-10">
                I'm currently looking for a junior DevOps role where I can contribute 
                and grow. Let's build something amazing!
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-slate-900 border border-slate-800"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">Name</label>
                  <Input 
                    placeholder="John Doe" 
                    className="bg-slate-950 border-slate-800 focus:border-sky-500 h-12 rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
                  <Input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="bg-slate-950 border-slate-800 focus:border-sky-500 h-12 rounded-xl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Subject</label>
                <Input 
                  placeholder="Project Inquiry" 
                  className="bg-slate-950 border-slate-800 focus:border-sky-500 h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 ml-1">Message</label>
                <Textarea 
                  placeholder="Tell me about your project..." 
                  className="bg-slate-950 border-slate-800 focus:border-sky-500 min-h-[150px] rounded-xl resize-none"
                />
              </div>
              <Button className="w-full bg-sky-500 hover:bg-sky-600 text-white h-14 text-lg font-bold rounded-xl shadow-lg shadow-sky-500/20 transition-all hover:scale-[1.02]">
                Send Message <Send className="ml-2 w-5 h-5" />
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
