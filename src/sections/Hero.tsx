"use client";
import { motion, Variants } from "framer-motion";
import { Download, ExternalLink, Github, Linkedin, Mail } from "lucide-react";

export default function Hero() {
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center pt-20 pb-10 px-6 sm:px-12">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-2/10 rounded-full blur-[100px] pointer-events-none" />

            <motion.div
                className="glass-card relative z-10 p-8 sm:p-12 max-w-4xl w-full flex flex-col items-center text-center overflow-hidden group"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-2/50 rounded-2xl transition-all duration-700 pointer-events-none" />

                <motion.div variants={itemVariants} className="mb-4 inline-flex items-center space-x-2 bg-neon-1/20 px-4 py-2 rounded-full border border-neon-1/30">
                    <span className="w-2 h-2 rounded-full bg-neon-3 animate-pulse" />
                    <span className="text-sm font-mono text-neon-3 uppercase tracking-wider">Available for work</span>
                </motion.div>

                <motion.h1
                    variants={itemVariants}
                    className="text-5xl sm:text-7xl font-bold tracking-tight mb-4"
                >
                    L.L.V. <span className="neon-text">SIVA SHANKAR</span>
                </motion.h1>

                <motion.h2
                    variants={itemVariants}
                    className="text-xl sm:text-3xl text-gray-300 font-medium mb-6"
                >
                    MCA Student | <span className="text-white">AI & Python Full Stack Developer</span>
                </motion.h2>

                <motion.p
                    variants={itemVariants}
                    className="text-gray-400 text-lg sm:text-xl max-w-2xl mb-10 leading-relaxed"
                >
                    Motivated MCA student with strong academic performance (CGPA 8.37) and a passion for Artificial Intelligence and Full Stack Development. Skilled in C, HTML, CSS, JavaScript, SQL, MongoDB, and DBMS concepts. Focused on building intelligent and scalable applications.
                </motion.p>

                <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-6 mb-12">
                    <a href="#projects" className="neon-button flex items-center gap-2 group/btn">
                        View Projects
                        <ExternalLink size={18} className="transition-transform group-hover/btn:translate-x-1" />
                    </a>
                    <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-full border border-white/20 transition-all flex items-center gap-2 hover:border-white/40">
                        Download Resume
                        <Download size={18} />
                    </a>
                </motion.div>

                <motion.div variants={itemVariants} className="flex items-center gap-6">
                    <SocialLink href="https://www.linkedin.com/in/siva-shankar-9b184b32b/" icon={<Linkedin />} />
                    <SocialLink href="https://github.com/sivashankarlingam" icon={<Github />} />
                    <SocialLink href="https://leetcode.com/u/MG46BpV2hb/" icon={<svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125 2.513 5.427 5.427 0 0 0 .862 2.063l.345.509 7.426 7.02c.045.035.087.058.129.07a.972.972 0 0 0 .285.03c.594-.012 1.076-.514 1.082-1.127l.004-.847c.002-.511-.341-.892-.81-1.01l-5.69-5.38a3.155 3.155 0 0 1-.72-1.127 3.2 3.2 0 0 1-.161-1.428 3.037 3.037 0 0 1 .53-1.077l.218-.323 3.328-3.58 4.793-5.011a.763.763 0 0 1 .55-.262c.21 0 .393.111.517.291l.24.364s.229.352.628.98L20 18.23l.117.18c.204.316.592.428.94.27a.97.97 0 0 0 .53-.518c.11-.25.107-.535-.008-.782l-.125-.195-5.917-8.913-3.665-5.594A1.36 1.36 0 0 0 13.483 0zm-2.856 15.226a.695.695 0 0 0-.487.21l-3.238 3.067-.091.096a.17.17 0 0 0-.05.124c0 .097.078.176.175.176l.095-.005 3.239-3.067a.69.69 0 0 0 .205-.486.685.685 0 0 0-.212-.485.689.689 0 0 0-.486-.21M18.847 8.35c.163-.036.315-.121.433-.243l3.243-3.346v-.095a.17.17 0 0 0-.05-.124.177.177 0 0 0-.125-.05h-.096l-3.243 3.347a.693.693 0 0 0-.21.487c.002.19.078.373.212.507a.687.687 0 0 0 .487.213L18.847 8.35z" /></svg>} />
                    <SocialLink href="mailto:sivashankar@example.com" icon={<Mail />} />
                </motion.div>
            </motion.div>
        </section>
    );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-neon-3 hover:border-neon-3/50 hover:shadow-neon-pink transition-all duration-300 hover:scale-110"
        >
            {icon}
        </a>
    );
}
