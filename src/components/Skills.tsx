/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { IconType } from "react-icons";
import { 
  SiDocker, 
  SiKubernetes, 
  SiJenkins, 
  SiTerraform, 
  SiAnsible, 
  SiGit, 
  SiPython, 
  SiLinux,
  SiPrometheus,
  SiGrafana,
  SiElasticstack,
  SiMongodb,
  SiMysql,
  SiNginx,
  SiGithubactions
} from "react-icons/si";
import { FaAmazon } from "react-icons/fa";

interface Skill {
  name: string;
  icon: IconType;
  color: string;
  bg: string;
}

const skills: Skill[] = [
  { name: "AWS", icon: FaAmazon, color: "text-orange-400", bg: "bg-orange-400/10" },
  { name: "Docker", icon: SiDocker, color: "text-sky-400", bg: "bg-sky-400/10" },
  { name: "Kubernetes", icon: SiKubernetes, color: "text-blue-500", bg: "bg-blue-500/10" },
  { name: "Terraform", icon: SiTerraform, color: "text-purple-400", bg: "bg-purple-400/10" },
  { name: "Ansible", icon: SiAnsible, color: "text-red-500", bg: "bg-red-500/10" },
  { name: "Jenkins", icon: SiJenkins, color: "text-red-400", bg: "bg-red-400/10" },
  { name: "GitHub Actions", icon: SiGithubactions, color: "text-white", bg: "bg-white/10" },
  { name: "Git", icon: SiGit, color: "text-orange-500", bg: "bg-orange-500/10" },
  { name: "Prometheus", icon: SiPrometheus, color: "text-orange-600", bg: "bg-orange-600/10" },
  { name: "Grafana", icon: SiGrafana, color: "text-orange-500", bg: "bg-orange-500/10" },
  { name: "ELK Stack", icon: SiElasticstack, color: "text-sky-500", bg: "bg-sky-500/10" },
  { name: "Nginx", icon: SiNginx, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { name: "Python", icon: SiPython, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { name: "Linux", icon: SiLinux, color: "text-slate-300", bg: "bg-slate-300/10" },
  { name: "MongoDB", icon: SiMongodb, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  { name: "MySQL", icon: SiMysql, color: "text-sky-600", bg: "bg-sky-600/10" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Technical Arsenal
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-sky-500 mx-auto rounded-full"
          />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            A comprehensive set of tools and technologies I use to build, deploy, and manage 
            modern cloud infrastructure.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon as any;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className={`p-8 rounded-2xl border border-slate-800 bg-slate-900 flex flex-col items-center justify-center gap-4 transition-all hover:border-sky-500/50 hover:shadow-xl hover:shadow-sky-500/10`}
              >
                <div className={`p-4 rounded-xl ${skill.bg} ${skill.color}`}>
                  <Icon className="w-10 h-10" />
                </div>
                <span className="text-slate-200 font-semibold tracking-wide">{skill.name}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
