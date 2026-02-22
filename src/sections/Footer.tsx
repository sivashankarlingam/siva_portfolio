"use client";
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
    const currentYear = new Date().getFullYear();
    // Using 2026 for copyright as requested
    const displayYear = "2026";

    return (
        <footer className="relative border-t border-white/5 bg-black/50 pt-16 pb-8 overflow-hidden">
            {/* Animated Neon Divider */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-2 to-transparent opacity-50" />
            <motion.div
                className="absolute top-0 left-[-100%] w-1/2 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                animate={{ left: "200%" }}
                transition={{ duration: 3, ease: "easeInOut", repeat: Infinity, repeatDelay: 5 }}
            />

            <div className="max-w-6xl mx-auto px-6 sm:px-12 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">

                    <div className="text-center md:text-left">
                        <h2 className="text-2xl font-bold mb-2">L.L.V. <span className="neon-text">SIVA SHANKAR</span></h2>
                        <p className="text-gray-400">AI & Python Full Stack Developer</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <SocialLink href="https://www.linkedin.com/in/siva-shankar-9b184b32b/" icon={<Linkedin />} />
                        <SocialLink href="https://github.com/sivashankarlingam" icon={<Github />} />
                        <SocialLink href="https://leetcode.com/u/MG46BpV2hb/" icon={<svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125 2.513 5.427 5.427 0 0 0 .862 2.063l.345.509 7.426 7.02c.045.035.087.058.129.07a.972.972 0 0 0 .285.03c.594-.012 1.076-.514 1.082-1.127l.004-.847c.002-.511-.341-.892-.81-1.01l-5.69-5.38a3.155 3.155 0 0 1-.72-1.127 3.2 3.2 0 0 1-.161-1.428 3.037 3.037 0 0 1 .53-1.077l.218-.323 3.328-3.58 4.793-5.011a.763.763 0 0 1 .55-.262c.21 0 .393.111.517.291l.24.364s.229.352.628.98L20 18.23l.117.18c.204.316.592.428.94.27a.97.97 0 0 0 .53-.518c.11-.25.107-.535-.008-.782l-.125-.195-5.917-8.913-3.665-5.594A1.36 1.36 0 0 0 13.483 0zm-2.856 15.226a.695.695 0 0 0-.487.21l-3.238 3.067-.091.096a.17.17 0 0 0-.05.124c0 .097.078.176.175.176l.095-.005 3.239-3.067a.69.69 0 0 0 .205-.486.685.685 0 0 0-.212-.485.689.689 0 0 0-.486-.21M18.847 8.35c.163-.036.315-.121.433-.243l3.243-3.346v-.095a.17.17 0 0 0-.05-.124.177.177 0 0 0-.125-.05h-.096l-3.243 3.347a.693.693 0 0 0-.21.487c.002.19.078.373.212.507a.687.687 0 0 0 .487.213L18.847 8.35z" /></svg>} />
                        <SocialLink href="mailto:sivashankar@example.com" icon={<Mail />} />
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>© {displayYear} L.L.V.SIVA SHANKAR. All rights reserved.</p>
                    <div className="flex items-center gap-1 group">
                        <span>Designed & Developed by</span>
                        <span className="text-gray-300 font-medium group-hover:text-neon-3 transition-colors">L.SIVA SHANKAR</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-neon-3 hover:border-neon-3/50 hover:bg-neon-3/10 transition-all duration-300 hover:-translate-y-1"
        >
            {icon}
        </a>
    );
}
