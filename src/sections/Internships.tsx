"use client";
import { Briefcase } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import { motion } from "framer-motion";

export default function Internships() {
    const experiences = [
        {
            role: "Software Developer Intern",
            company: "Future Company",
            period: "Expected 2025",
            description: "Ready to contribute to innovative projects and apply my skills in AI and Full Stack Development.",
        }
    ]; // Placeholder for future entries

    return (
        <section id="experience" className="py-24 px-6 sm:px-12 relative">
            <div className="max-w-4xl mx-auto">
                <SectionReveal>
                    <div className="flex items-center gap-4 mb-16 justify-center">
                        <div className="h-px bg-gradient-to-l from-neon-2 to-transparent flex-1 hidden md:block" />
                        <h2 className="text-4xl font-bold text-center">Work <span className="neon-text">Experience</span></h2>
                        <div className="h-px bg-gradient-to-r from-neon-2 to-transparent flex-1 hidden md:block" />
                    </div>
                </SectionReveal>

                <div className="relative">
                    {/* Central Line */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-2 via-neon-2/50 to-transparent -translate-x-1/2" />

                    {experiences.map((exp, index) => {
                        const isEven = index % 2 === 0;
                        return (
                            <div key={index} className="relative mb-12 w-full">
                                {/* Timeline dot */}
                                <div className="absolute left-6 md:left-1/2 top-8 w-10 h-10 bg-black border-2 border-neon-2 rounded-full -translate-x-1/2 flex items-center justify-center z-10 shadow-neon">
                                    <Briefcase className="w-4 h-4 text-neon-3" />
                                </div>

                                <div className={`flex flex-col md:flex-row ${isEven ? "md:flex-row-reverse" : ""} items-center w-full`}>
                                    {/* Empty space for alternating layout */}
                                    <div className="hidden md:block md:w-1/2" />

                                    {/* Content Card */}
                                    <motion.div
                                        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true, margin: "-100px" }}
                                        transition={{ duration: 0.6, delay: 0.2 }}
                                        className={`w-full pl-20 pr-0 md:w-1/2 ${isEven ? "md:pl-16 md:pr-0" : "md:pr-16 md:pl-0"}`}
                                    >
                                        <div className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
                                            <div className={`absolute top-0 w-32 h-32 bg-neon-2/10 rounded-full blur-[50px] pointer-events-none ${isEven ? "left-0" : "right-0"}`} />

                                            <span className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-neon-2 text-sm font-medium mb-4">
                                                {exp.period}
                                            </span>
                                            <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-neon-3 transition-colors">{exp.role}</h3>
                                            <h4 className="text-lg font-medium text-gray-400 mb-4">{exp.company}</h4>
                                            <p className="text-gray-500 leading-relaxed">
                                                {exp.description}
                                            </p>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
