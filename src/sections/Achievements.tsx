"use client";
import { Trophy, Code, Star } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import { motion } from "framer-motion";

export default function Achievements() {
    const achievements = [
        {
            title: "Academic Excellence",
            description: "Consistently maintained high academic performance with a strong CGPA track record from SSC to MCA.",
            icon: <Trophy className="w-8 h-8 text-neon-2" />,
        },
        {
            title: "Tech Stack Mastery",
            description: "Proficient in modern full scale web development using Python, React, Next.js, and MongoDB.",
            icon: <Code className="w-8 h-8 text-neon-3" />,
        },
        {
            title: "Problem Solving",
            description: "Active coder on LeetCode with dedicated problem-solving approach in algorithmic complexities.",
            icon: <Star className="w-8 h-8 text-neon-1" />,
        }
    ];

    return (
        <section id="achievements" className="py-24 px-6 sm:px-12 relative min-h-screen flex items-center justify-center">
            <div className="max-w-6xl mx-auto w-full">
                <SectionReveal>
                    <div className="flex flex-col items-center mb-16 text-center">
                        <h2 className="text-4xl font-bold mb-4">Milestones & <span className="neon-text">Achievements</span></h2>
                        <p className="text-gray-400 max-w-2xl">A snapshot of my academic accomplishments and technical journey.</p>
                    </div>
                </SectionReveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {achievements.map((item, index) => (
                        <SectionReveal key={index} delay={index * 0.2}>
                            <motion.div
                                whileHover={{ y: -10 }}
                                className="glass-card p-8 h-full flex flex-col items-center text-center group border-t-2 border-t-transparent hover:border-t-neon-2 transition-all duration-300 relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-b from-neon-2/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="w-20 h-20 mb-6 bg-black/50 border border-white/10 rounded-2xl flex items-center justify-center group-hover:scale-110 group-hover:bg-neon-2/10 transition-all duration-500 shadow-neon group-hover:shadow-neon-strong">
                                    {item.icon}
                                </div>

                                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-neon-3 transition-colors">{item.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-[15px]">{item.description}</p>

                            </motion.div>
                        </SectionReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
