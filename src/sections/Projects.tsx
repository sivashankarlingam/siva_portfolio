"use client";
import { ExternalLink, Github, MonitorPlay } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import Image from "next/image";

export default function Projects() {
    const projects = [
        {
            title: "AI Wallpaper Change Based on Mood Swings",
            description: "An AI-based application that dynamically changes desktop wallpaper based on detected user mood using facial recognition and machine learning algorithms.",
            tags: ["Python", "OpenCV", "Machine Learning", "AI"],
            links: {
                github: "https://github.com/sivashankarlingam",
                demo: "#",
            }
        },
        // Adding placeholder for future projects to show the grid layout better
        {
            title: "Portfolio Website & Design System",
            description: "A modern, highly optimized portfolio built with Next.js 15, Tailwind CSS v4, and Framer Motion, featuring complex animations and neon dark theme.",
            tags: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
            links: {
                github: "https://github.com/sivashankarlingam",
                demo: "#",
            }
        }
    ];

    return (
        <section id="projects" className="py-20 px-6 sm:px-12 relative min-h-screen">
            <div className="absolute top-1/2 -right-[20%] w-[500px] h-[500px] bg-neon-1/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto">
                <SectionReveal>
                    <div className="flex items-center gap-4 mb-16">
                        <h2 className="text-4xl font-bold">Featured <span className="neon-text">Projects</span></h2>
                        <div className="h-px bg-gradient-to-r from-neon-2 to-transparent flex-1" />
                    </div>
                </SectionReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {projects.map((project, index) => (
                        <SectionReveal key={index} delay={index * 0.2}>
                            <div className="glass-card group flex flex-col h-full overflow-hidden border border-white/5 hover:border-neon-2/50 transition-all duration-500">

                                {/* Project Image Placeholder */}
                                <div className="relative h-48 sm:h-64 w-full bg-black/50 overflow-hidden flex items-center justify-center border-b border-white/5 group-hover:border-neon-2/20 transition-colors">
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                                    <MonitorPlay className="w-16 h-16 text-white/10 group-hover:text-neon-2/40 transition-colors duration-500 group-hover:scale-110" />

                                    {/* Neon overlay effect */}
                                    <div className="absolute inset-0 bg-neon-2/0 group-hover:bg-neon-2/10 transition-colors duration-500 z-20" />
                                </div>

                                <div className="p-6 sm:p-8 flex flex-col flex-1 relative z-30">
                                    <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-neon-3 transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-gray-400 mb-6 flex-1 text-sm sm:text-base leading-relaxed">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} className="text-xs font-mono text-neon-2 bg-neon-2/10 px-3 py-1 rounded-full border border-neon-2/20">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center justify-between pt-6 border-t border-white/10 group-hover:border-neon-2/30 transition-colors">
                                        <div className="flex gap-4">
                                            {project.links.github && (
                                                <a href={project.links.github} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                                    <Github className="w-5 h-5" />
                                                </a>
                                            )}
                                            {project.links.demo !== "#" && (
                                                <a href={project.links.demo} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors">
                                                    <ExternalLink className="w-5 h-5" />
                                                </a>
                                            )}
                                        </div>

                                        <a href={project.links.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-white flex items-center gap-2 group/link relative overflow-hidden px-4 py-2 rounded-full border border-white/10 hover:border-neon-2/50 hover:bg-neon-2/10 transition-all">
                                            <span className="relative z-10 flex items-center gap-2">
                                                View Details
                                                <ExternalLink size={14} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </SectionReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
