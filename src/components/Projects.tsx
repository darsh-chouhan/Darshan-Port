/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Github, ExternalLink, Code2, Layers, Cpu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const projects = [
  {
    title: "End-to-End DevOps CI/CD Pipeline",
    description: "Designed and implemented a complete CI/CD pipeline using Jenkins for automated build, test, and deployment. Containerized the application using Docker and deployed on AWS EC2 for scalable hosting.",
    image: "https://picsum.photos/seed/pipeline/600/400",
    tools: ["Jenkins", "Docker", "AWS EC2", "GitHub", "Linux"],
    github: "https://github.com",
    icon: Code2,
    color: "text-sky-400"
  },
  {
    title: "MERN Stack Deployment on Kubernetes",
    description: "Deployed a full-stack MERN (MongoDB, Express, React, Node.js) application on a Kubernetes cluster using Kubeadm. Configured Pods, Deployments, and Services for orchestration and scaling.",
    image: "https://picsum.photos/seed/kubernetes/600/400",
    tools: ["Kubernetes", "Docker", "MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com",
    icon: Layers,
    color: "text-indigo-400"
  },
  {
    title: "Infrastructure as Code with Terraform",
    description: "Learned and practiced infrastructure automation basics using Terraform to provision cloud resources, ensuring consistency across multiple environments.",
    image: "https://picsum.photos/seed/terraform/600/400",
    tools: ["Terraform", "AWS", "IaC"],
    github: "https://github.com",
    icon: Cpu,
    color: "text-amber-400"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            className="h-1 w-20 bg-sky-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="bg-slate-900 border-slate-800 overflow-hidden group hover:border-sky-500/50 transition-all duration-500 h-full flex flex-col">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-all" />
                  <div className="absolute top-4 right-4">
                    <div className={`p-2 rounded-lg bg-slate-900/80 backdrop-blur-sm border border-slate-700 ${project.color}`}>
                      <project.icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl text-white group-hover:text-sky-400 transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map(tool => (
                      <Badge key={tool} variant="secondary" className="bg-slate-800 text-slate-300 border-slate-700">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="pt-0 border-t border-slate-800/50 mt-4">
                  <div className="flex justify-between items-center w-full pt-4">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" /> Code
                    </a>
                    <a 
                      href="#" 
                      className="flex items-center gap-2 text-sm font-medium text-sky-400 hover:text-sky-300 transition-colors"
                    >
                      Live Demo <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
