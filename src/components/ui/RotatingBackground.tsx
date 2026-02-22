"use client";

export default function RotatingBackground() {
    return (
        <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1] overflow-hidden flex items-center justify-center opacity-30">
            <div className="w-[150vw] h-[150vw] max-w-[2000px] max-h-[2000px] animate-spin-slow">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="50" cy="50" r="45" stroke="var(--color-neon-1)" strokeWidth="0.1" strokeDasharray="1 2" opacity="0.3" />
                    <circle cx="50" cy="50" r="35" stroke="var(--color-neon-2)" strokeWidth="0.15" strokeDasharray="2 4" opacity="0.4" />
                    <circle cx="50" cy="50" r="25" stroke="var(--color-neon-3)" strokeWidth="0.2" strokeDasharray="4 8" opacity="0.5" />
                    <path d="M50 5 L50 95 M5 50 L95 50" stroke="var(--color-neon-2)" strokeWidth="0.05" opacity="0.2" />
                </svg>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-neon-1/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />
        </div>
    );
}
