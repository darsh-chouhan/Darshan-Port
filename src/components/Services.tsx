/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { GitBranch, CloudLightning, Box, Settings, Activity } from "lucide-react";

const services = [
  {
    title: "CI/CD Pipeline Setup",
    description: "Designing and implementing robust automated pipelines for seamless code integration and delivery.",
    icon: GitBranch,
    color: "text-sky-400",
    bg: "bg-sky-400/10"
  },
  {
    title: "Cloud Deployment (AWS)",
    description: "Architecting scalable and secure cloud infrastructure on AWS using best practices.",
    icon: CloudLightning,
    color: "text-amber-400",
    bg: "bg-amber-400/10"
  },
  {
    title: "Docker Containerization",
    description: "Transforming monolithic applications into portable, efficient containerized microservices.",
    icon: Box,
    color: "text-indigo-400",
    bg: "bg-indigo-400/10"
  },
  {
    title: "Infrastructure Automation",
    description: "Using Terraform and Ansible to manage infrastructure as code, ensuring consistency and speed.",
    icon: Settings,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  {
    title: "Monitoring & Logging",
    description: "Setting up observability stacks to ensure system health and rapid troubleshooting.",
    icon: Activity,
    color: "text-rose-400",
    bg: "bg-rose-400/10"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            What I Offer
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-sky-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-sky-500/30 transition-all group"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
          
          {/* CTA Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="p-8 rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 flex flex-col items-center justify-center text-center group cursor-pointer"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <h3 className="text-2xl font-bold text-white mb-4">Have a custom requirement?</h3>
            <p className="text-white/80 mb-6">
              I'm always open to discussing new projects and challenges.
            </p>
            <div className="px-6 py-3 bg-white text-sky-600 font-bold rounded-xl group-hover:scale-105 transition-transform">
              Let's Talk
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
