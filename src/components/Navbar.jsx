
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Trophy,
    Sun,
    Moon,
    Menu,
    X,
    ChevronDown,
    Sparkles,
} from "lucide-react";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

const applyTheme = (isDark) => {
    const root = document.documentElement;
    if (isDark) {
        root.classList.add("dark");
    } else {
        root.classList.remove("dark");
    }
};

export default function Navbar() {
    const { data: session } = authClient.useSession();
    const user = session?.user;
    const pathname = usePathname();
    const router = useRouter();

    const [dark, setDark] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [dropdown, setDropdown] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("sportnest-theme") === "dark";
        setDark(saved);
        applyTheme(saved);
    }, []);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 18);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (user?.email) {
            axios
                .post(
                    `${serverUrl}/api/jwt`,
                    { email: user.email },
                    { withCredentials: true },
                )
                .catch(() => {});
        }
    }, [user?.email]);

    const handleThemeToggle = () => {
        const next = !dark;
        setDark(next);
        localStorage.setItem("sportnest-theme", next ? "dark" : "light");
        applyTheme(next);
    };

    const handleLogout = async () => {
        try {
            await axios.post(
                `${serverUrl}/api/logout`,
                {},
                { withCredentials: true },
            );
            await authClient.signOut();
            setDropdown(false);
            toast.success("Logged out successfully");
            router.push("/");
        } catch {
            toast.error("Logout failed");
        }
    };

    const links = [
        { name: "Home", href: "/" },
        { name: "All Facilities", href: "/facilities" },
        ...(user
            ? [
                  { name: "My Bookings", href: "/my-bookings" },
                  { name: "Add Facility", href: "/add-facility" },
                  { name: "Manage My Facilities", href: "/manage-facilities" },
              ]
            : []),
    ];

    return (
        <motion.header
            initial={{ y: -24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className={`sticky top-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "backdrop-blur-xl bg-white/85 dark:bg-slate-950/85 border-b border-emerald-500/20 shadow-[0_10px_30px_-10px_rgba(16,185,129,0.2)]"
                    : "backdrop-blur-md bg-white/75 dark:bg-slate-950/75 border-b border-slate-200/70 dark:border-slate-800/70"
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2.5 group">
                    <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.06 }}
                        transition={{ duration: 0.4 }}
                        className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/25"
                    >
                        <Trophy className="w-5 h-5" />
                    </motion.div>
                    <span className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                        Sport
                        <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">
                            Nest
                        </span>
                    </span>
                </Link>

                <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-900/80 p-1 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
                    {links.map((item) => {
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`relative px-3.5 py-1.5 rounded-xl text-sm font-semibold transition ${
                                    active
                                        ? "text-emerald-700 dark:text-emerald-300"
                                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                                }`}
                            >
                                {active && (
                                    <motion.span
                                        layoutId="activeNavPill"
                                        transition={{
                                            type: "spring",
                                            stiffness: 380,
                                            damping: 30,
                                        }}
                                        className="absolute inset-0 rounded-xl bg-white dark:bg-slate-800 shadow-sm border border-emerald-500/20 -z-0"
                                    />
                                )}
                                <span className="relative z-10">
                                    {item.name}
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-2.5">
                    <motion.button
                        whileTap={{ scale: 0.9, rotate: 15 }}
                        type="button"
                        onClick={handleThemeToggle}
                        aria-label="Toggle Theme"
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 text-slate-700 dark:text-slate-200 hover:border-emerald-500/40 cursor-pointer"
                    >
                        {dark ? (
                            <Sun className="w-4 h-4 text-amber-400" />
                        ) : (
                            <Moon className="w-4 h-4" />
                        )}
                    </motion.button>

                    {user ? (
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => setDropdown(!dropdown)}
                                className="flex items-center gap-2 px-2.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-50/60 dark:bg-slate-900 hover:border-emerald-500 transition cursor-pointer"
                            >
                                <img
                                    src={
                                        user.image ||
                                        "https://i.ibb.co/2kR5zq0/default-avatar.png"
                                    }
                                    alt={user.name || "Profile"}
                                    className="w-7 h-7 rounded-full object-cover ring-2 ring-emerald-500/40"
                                />
                                <span className="hidden sm:inline text-sm font-semibold max-w-[100px] truncate">
                                    {user.name}
                                </span>
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform ${dropdown ? "rotate-180" : ""}`}
                                />
                            </button>

                            <AnimatePresence>
                                {dropdown && (
                                    <motion.div
                                        initial={{
                                            opacity: 0,
                                            y: 8,
                                            scale: 0.96,
                                        }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                                        transition={{ duration: 0.16 }}
                                        className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl py-2 z-50"
                                    >
                                        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                                            <p className="text-xs font-bold truncate">
                                                {user.name}
                                            </p>
                                            <p className="text-[11px] text-slate-500 truncate">
                                                {user.email}
                                            </p>
                                        </div>
                                        <Link
                                            href="/my-bookings"
                                            onClick={() => setDropdown(false)}
                                            className="block px-4 py-2 text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
                                        >
                                            My Bookings
                                        </Link>
                                        <Link
                                            href="/add-facility"
                                            onClick={() => setDropdown(false)}
                                            className="block px-4 py-2 text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
                                        >
                                            Add Facility
                                        </Link>
                                        <Link
                                            href="/manage-facilities"
                                            onClick={() => setDropdown(false)}
                                            className="block px-4 py-2 text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
                                        >
                                            Manage My Facilities
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={handleLogout}
                                            className="w-full text-left px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                                        >
                                            Logout
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-semibold shadow-md shadow-emerald-600/25 transition"
                        >
                            <Sparkles className="w-3.5 h-3.5" />
                            Login
                        </Link>
                    )}

                    <button
                        type="button"
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="lg:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 cursor-pointer"
                    >
                        {mobileMenu ? (
                            <X className="w-5 h-5" />
                        ) : (
                            <Menu className="w-5 h-5" />
                        )}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mobileMenu && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="lg:hidden overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 py-3 space-y-1"
                    >
                        {links.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileMenu(false)}
                                className={`block px-3.5 py-2 rounded-xl text-sm font-semibold ${
                                    pathname === item.href
                                        ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400"
                                        : "text-slate-700 dark:text-slate-300"
                                }`}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
