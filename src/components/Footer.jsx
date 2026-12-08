"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, Mail, Phone, MapPin } from "lucide-react";
import { FaXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";

export default function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative bg-slate-950 text-slate-300 border-t border-slate-800/80 mt-20 overflow-hidden"
        >
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-40 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <Link href="/" className="flex items-center gap-2.5 mb-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/20">
                            <Trophy className="w-5 h-5" />
                        </div>
                        <span className="text-xl font-extrabold text-white">
                            Sport<span className="text-emerald-400">Nest</span>
                        </span>
                    </Link>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Reserve football turfs, badminton courts, swimming
                        lanes, and tennis courts in minutes with real-time slot
                        clarity.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-3">Contact Info</h3>
                    <ul className="space-y-2.5 text-sm text-slate-400">
                        <li className="flex items-center gap-2.5">
                            <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>Dhaka, Bangladesh</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>+880 1700-123456</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>contact@sportnest.app</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-3">Social Links</h3>
                    <div className="flex items-center gap-3">
                        {[
                            {
                                href: "https://x.com",
                                label: "X",
                                Icon: FaXTwitter,
                            },
                            {
                                href: "https://facebook.com",
                                label: "Facebook",
                                Icon: FaFacebookF,
                            },
                            {
                                href: "https://instagram.com",
                                label: "Instagram",
                                Icon: FaInstagram,
                            },
                        ].map(({ href, label, Icon }) => (
                            <motion.a
                                key={label}
                                whileHover={{ y: -3, scale: 1.06 }}
                                whileTap={{ scale: 0.94 }}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:border-emerald-500 text-white transition"
                            >
                                <Icon className="w-4 h-4" />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative z-10 border-t border-slate-800/80 py-5 text-center text-sm text-slate-500">
                © 2026 SportNest. All rights reserved.
            </div>
        </motion.footer>
    );
}
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Trophy, Mail, Phone, MapPin } from "lucide-react";
import { FaXTwitter, FaFacebookF, FaInstagram } from "react-icons/fa6";

export default function Footer() {
    return (
        <motion.footer
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative bg-slate-950 text-slate-300 border-t border-slate-800/80 mt-20 overflow-hidden"
        >
            <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-40 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <Link href="/" className="flex items-center gap-2.5 mb-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/20">
                            <Trophy className="w-5 h-5" />
                        </div>
                        <span className="text-xl font-extrabold text-white">
                            Sport<span className="text-emerald-400">Nest</span>
                        </span>
                    </Link>
                    <p className="text-sm text-slate-400 leading-relaxed">
                        Reserve football turfs, badminton courts, swimming
                        lanes, and tennis courts in minutes with real-time slot
                        clarity.
                    </p>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-3">Contact Info</h3>
                    <ul className="space-y-2.5 text-sm text-slate-400">
                        <li className="flex items-center gap-2.5">
                            <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>Dhaka, Bangladesh</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>+880 1700-123456</span>
                        </li>
                        <li className="flex items-center gap-2.5">
                            <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                            <span>contact@sportnest.app</span>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-white font-bold mb-3">Social Links</h3>
                    <div className="flex items-center gap-3">
                        {[
                            {
                                href: "https://x.com",
                                label: "X",
                                Icon: FaXTwitter,
                            },
                            {
                                href: "https://facebook.com",
                                label: "Facebook",
                                Icon: FaFacebookF,
                            },
                            {
                                href: "https://instagram.com",
                                label: "Instagram",
                                Icon: FaInstagram,
                            },
                        ].map(({ href, label, Icon }) => (
                            <motion.a
                                key={label}
                                whileHover={{ y: -3, scale: 1.06 }}
                                whileTap={{ scale: 0.94 }}
                                href={href}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={label}
                                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:border-emerald-500 text-white transition"
                            >
                                <Icon className="w-4 h-4" />
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative z-10 border-t border-slate-800/80 py-5 text-center text-sm text-slate-500">
                © 2026 SportNest. All rights reserved.
            </div>
        </motion.footer>
    );
}
