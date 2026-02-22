"use client";
import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle, AlertCircle, Loader2, Mail, MapPin, Phone } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import { motion, AnimatePresence } from "framer-motion";

export default function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formRef.current) return;

        setIsSubmitting(true);
        setSubmitStatus("idle");

        try {
            await emailjs.sendForm(
                "service_zhc1ia9",
                "template_o0j46p9",
                formRef.current,
                "taZx8LI6uxpBCVKAD"
            );
            setSubmitStatus("success");
            formRef.current.reset();

            // Reset status after 5 seconds
            setTimeout(() => setSubmitStatus("idle"), 5000);
        } catch (error) {
            console.error(error);
            setSubmitStatus("error");
            setTimeout(() => setSubmitStatus("idle"), 5000);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-24 px-6 sm:px-12 relative min-h-screen flex items-center">
            <div className="absolute top-1/2 -left-[20%] w-[500px] h-[500px] bg-neon-3/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-6xl mx-auto w-full">
                <SectionReveal>
                    <div className="flex flex-col items-center mb-16 text-center">
                        <h2 className="text-4xl font-bold mb-4">Get In <span className="neon-text">Touch</span></h2>
                        <p className="text-gray-400 max-w-2xl">Have a project in mind or just want to say hi? I'd love to hear from you!</p>
                    </div>
                </SectionReveal>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

                    <SectionReveal delay={0.2} className="lg:col-span-2 space-y-8">
                        <div className="glass-card p-8 h-full">
                            <h3 className="text-2xl font-bold mb-8 text-white">Contact Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-neon-2/30 transition-colors group">
                                    <div className="bg-neon-2/20 p-3 rounded-lg text-neon-2 group-hover:scale-110 transition-transform">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Email</p>
                                        <a href="mailto:sivashankar@example.com" className="text-white hover:text-neon-3 transition-colors font-medium">sivashankar@example.com</a>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-neon-2/30 transition-colors group">
                                    <div className="bg-neon-2/20 p-3 rounded-lg text-neon-2 group-hover:scale-110 transition-transform">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Location</p>
                                        <p className="text-white font-medium">Andhra Pradesh, India</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:border-neon-2/30 transition-colors group">
                                    <div className="bg-neon-2/20 p-3 rounded-lg text-neon-2 group-hover:scale-110 transition-transform">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-400 mb-1">Phone</p>
                                        <a href="tel:+1234567890" className="text-white hover:text-neon-3 transition-colors font-medium">+91 xxxxx xxxxx</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.4} className="lg:col-span-3">
                        <div className="glass-card p-8 relative overflow-hidden">
                            <div className="absolute -top-10 -right-10 w-40 h-40 bg-neon-2/20 blur-3xl rounded-full" />

                            <form ref={formRef} onSubmit={handleSubmit} className="relative z-10 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-neon-2 focus:ring-1 focus:ring-neon-2 transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium text-gray-300">Your Email</label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-neon-2 focus:ring-1 focus:ring-neon-2 transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        required
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-neon-2 focus:ring-1 focus:ring-neon-2 transition-colors"
                                        placeholder="Project Inquiry"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        required
                                        rows={5}
                                        className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-neon-2 focus:ring-1 focus:ring-neon-2 transition-colors resize-none"
                                        placeholder="Tell me about your project..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-neon-1 to-neon-3 text-white font-medium rounded-xl hover:shadow-neon-strong focus:outline-none focus:ring-2 focus:ring-neon-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-70 disabled:cursor-not-allowed transition-all hover:scale-[1.02] flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                    ) : (
                                        <>
                                            Send Message
                                            <Send className="w-5 h-5" />
                                        </>
                                    )}
                                </button>

                                <AnimatePresence>
                                    {submitStatus === "success" && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center gap-3 text-green-400 mt-4"
                                        >
                                            <CheckCircle className="w-5 h-5" />
                                            <p>Message sent successfully! I'll get back to you soon.</p>
                                        </motion.div>
                                    )}
                                    {submitStatus === "error" && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400 mt-4"
                                        >
                                            <AlertCircle className="w-5 h-5" />
                                            <p>Failed to send message. Please try again or email me directly.</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </form>
                        </div>
                    </SectionReveal>

                </div>
            </div>
        </section>
    );
}
