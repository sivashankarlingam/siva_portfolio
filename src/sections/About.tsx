"use client";
import { GraduationCap, Award } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";

export default function About() {
    const education = [
        {
            degree: "MCA",
            institution: "Swarnandhra College of Engineering and Technology",
            year: "2024–2026",
            score: "CGPA: 8.37",
        },
        {
            degree: "B.Sc (Computer Science)",
            institution: "SVKP & Dr. KS Raju A&S College",
            year: "2021–2024",
            score: "CGPA: 8.47",
        },
        {
            degree: "Intermediate (MPC)",
            institution: "SVKP & PV Junior College",
            year: "2019–2021",
            score: "CGPA: 8.55",
        },
        {
            degree: "SSC",
            institution: "Z.P.H.S High School",
            year: "2018–2019",
            score: "CGPA: 8.8",
        },
    ];

    return (
        <section id="about" className="py-20 px-6 sm:px-12 relative">
            <div className="max-w-4xl mx-auto">
                <SectionReveal>
                    <div className="flex items-center gap-4 mb-12">
                        <h2 className="text-4xl font-bold">About <span className="neon-text">Me</span></h2>
                        <div className="h-px bg-gradient-to-r from-neon-2 to-transparent flex-1" />
                    </div>
                </SectionReveal>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Career Objective & Badge */}
                    <SectionReveal delay={0.2} className="space-y-8">
                        <div className="glass-card p-8 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-3/10 rounded-full blur-[50px] group-hover:bg-neon-3/20 transition-all pointer-events-none" />
                            <h3 className="text-2xl justify-start items-center gap-2 flex font-semibold mb-4">
                                Career Objective
                            </h3>
                            <p className="text-gray-400 leading-relaxed text-lg">
                                To prove myself dedicated, worthy and energetic in a progressive organization that gives me scope to apply my knowledge and skills and be a valuable team member.
                            </p>

                            <div className="mt-8 flex items-center justify-between text-sm sm:text-base text-gray-400">
                                <span className="flex items-center gap-2">
                                    <svg className="w-5 h-5 text-neon-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Andhra Pradesh, India
                                </span>
                            </div>
                        </div>

                        <div className="relative group inline-block">
                            <div className="absolute inset-0 bg-neon-2/30 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative glass-card px-8 py-6 rounded-2xl flex items-center gap-6 border-neon-2/30">
                                <div className="bg-neon-2/20 p-4 rounded-xl text-neon-3">
                                    <Award size={32} />
                                </div>
                                <div>
                                    <p className="text-gray-400 font-medium">Highest Degree</p>
                                    <p className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                        MCA &ndash; <span className="neon-text">CGPA 8.37</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </SectionReveal>

                    {/* Education Timeline */}
                    <SectionReveal delay={0.4} className="relative">
                        <div className="absolute left-6 top-8 bottom-0 w-px bg-white/10" />
                        <div className="space-y-8">
                            {education.map((item, index) => (
                                <div key={index} className="relative pl-16 group">
                                    <div className="absolute left-[20px] top-2 text-neon-2 bg-background z-10 p-1 group-hover:scale-110 transition-transform">
                                        <GraduationCap size={20} />
                                    </div>

                                    <div className="glass-card p-6 border-white/5 hover:border-neon-2/30 hover:-translate-y-1 transition-all duration-300">
                                        <h4 className="text-xl font-semibold text-white mb-1 group-hover:text-neon-3 transition-colors">{item.degree}</h4>
                                        <p className="text-neon-2/80 text-sm font-medium mb-3">{item.institution}</p>
                                        <div className="flex justify-between items-center text-sm text-gray-500">
                                            <span>{item.year}</span>
                                            <span className="bg-white/5 px-3 py-1 rounded-full text-gray-300">{item.score}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionReveal>
                </div>
            </div>
        </section>
    );
}
