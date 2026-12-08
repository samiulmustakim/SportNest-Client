"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import axios from "axios";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import Marquee from "react-fast-marquee";
import FacilityCard from "@/components/FacilityCard";
import {
    Search,
    CalendarCheck,
    Trophy,
    ShieldCheck,
    Zap,
    Clock,
    Pause,
    Play,
} from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

const bannerSlides = [
    {
        title: "Book Top Football Turfs & Courts in Seconds",
        subtitle:
            "Find verified indoor and outdoor venues near you with instant slot availability and transparent hourly pricing.",
        image: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=1600&q=80",
    },
    {
        title: "Elevate Your Weekend Badminton & Tennis Matches",
        subtitle:
            "Reserve wooden badminton courts and floodlit tennis arenas without phone calls or waiting lines.",
        image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1600&q=80",
    },
    {
        title: "Dive Into Olympic-Grade Swimming Lanes",
        subtitle:
            "Pick your preferred time slot, invite your squad, and enjoy hassle-free sports scheduling.",
        image: "https://images.unsplash.com/photo-1530549387789-4c1017266635?auto=format&fit=crop&w=1600&q=80",
    },
];

const sportTags = [
    "5v5 Football Turf",
    "Indoor Badminton Court",
    "Swimming Lanes",
    "Clay & Hard Tennis Court",
    "Cricket Practice Nets",
    "Basketball Arena",
    "Futsal Indoor Pitch",
];

const sectionReveal = {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: "some" },
    transition: { duration: 0.5, ease: "easeOut" },
};

export default function HomePage() {
    const [featured, setFeatured] = useState([]);
    const [loading, setLoading] = useState(true);
    const [glidePaused, setGlidePaused] = useState(false);

    useEffect(() => {
        axios
            .get(`${serverUrl}/api/facilities?limit=6`)
            .then((res) => {
                setFeatured(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const movingCards = featured.length > 0 ? [...featured, ...featured] : [];

    return (
        <div>
            <section className="relative">
                <Swiper
                    modules={[Autoplay, Pagination, EffectFade]}
                    effect="fade"
                    autoplay={{ delay: 4500, disableOnInteraction: false }}
                    pagination={{ clickable: true }}
                    loop={true}
                    className="h-[520px] md:h-[580px]"
                >
                    {bannerSlides.map((slide, index) => (
                        <SwiperSlide key={index}>
                            <div
                                className="w-full h-full bg-cover bg-center relative flex items-center"
                                style={{
                                    backgroundImage: `url(${slide.image})`,
                                }}
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/60 to-slate-950/35" />
                                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                                    <motion.div
                                        initial={{ opacity: 0, y: 26 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.55 }}
                                        className="max-w-2xl space-y-5"
                                    >
                                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 backdrop-blur-md">
                                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                                            Play Anytime, Anywhere
                                        </span>
                                        <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
                                            {slide.title}
                                        </h1>
                                        <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
                                            {slide.subtitle}
                                        </p>
                                        <div className="pt-2 flex flex-wrap gap-3">
                                            <Link
                                                href="/facilities"
                                                className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold shadow-lg shadow-emerald-600/30 transition"
                                            >
                                                Explore Facilities
                                            </Link>
                                            <Link
                                                href="/add-facility"
                                                className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold backdrop-blur-md transition"
                                            >
                                                List Your Venue
                                            </Link>
                                        </div>
                                    </motion.div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </section>

            <section className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 text-white py-3.5 shadow-inner">
                <Marquee speed={45} gradient={false}>
                    {sportTags.map((tag, i) => (
                        <span
                            key={i}
                            className="mx-8 text-sm font-bold tracking-wide uppercase flex items-center gap-2"
                        >
                            <Trophy className="w-4 h-4 text-emerald-200" />{" "}
                            {tag}
                        </span>
                    ))}
                </Marquee>
            </section>

            <motion.section
                {...sectionReveal}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
            >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                            Featured Facilities
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5">
                            Live gliding arenas & courts—hover any card to pause
                            and book
                        </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <button
                            type="button"
                            onClick={() => setGlidePaused((p) => !p)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold hover:border-emerald-500 transition cursor-pointer"
                        >
                            {glidePaused ? (
                                <Play className="w-3.5 h-3.5" />
                            ) : (
                                <Pause className="w-3.5 h-3.5" />
                            )}
                            <span>
                                {glidePaused ? "Resume Motion" : "Pause Motion"}
                            </span>
                        </button>
                        <Link
                            href="/facilities"
                            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition"
                        >
                            View All Facilities
                        </Link>
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, idx) => (
                            <div
                                key={idx}
                                className="h-80 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse"
                            />
                        ))}
                    </div>
                ) : movingCards.length > 0 ? (
                    <div className="relative overflow-hidden rounded-3xl py-3">
                        <div
                            className={`animate-card-glide gap-6 px-2 ${glidePaused ? "paused" : ""}`}
                        >
                            {movingCards.map((facility, idx) => (
                                <FacilityCard
                                    key={`${facility._id}-${idx}`}
                                    facility={facility}
                                    glide={true}
                                />
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                        <p className="text-slate-500 dark:text-slate-400">
                            No facilities added yet. Log in and add your first
                            sports venue!
                        </p>
                    </div>
                )}
            </motion.section>

            <motion.section
                {...sectionReveal}
                className="bg-white dark:bg-slate-900/60 border-y border-slate-200 dark:border-slate-800 py-16"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                            How SportNest Works
                        </h2>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
                            Three simple steps from browsing venues to stepping
                            onto the pitch
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                Icon: Search,
                                title: "1. Discover Venues",
                                desc: "Search by facility name or filter by sport type to compare hourly rates, capacity, and locations.",
                            },
                            {
                                Icon: CalendarCheck,
                                title: "2. Pick Date & Slot",
                                desc: "Choose your preferred play date, available time slot, and duration with automatic price calculation.",
                            },
                            {
                                Icon: Trophy,
                                title: "3. Show Up & Play",
                                desc: "Track your reservations from your dashboard or cancel anytime if your match schedule changes.",
                            },
                        ].map(({ Icon, title, desc }, i) => (
                            <motion.div
                                key={title}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: "some" }}
                                transition={{ duration: 0.4, delay: i * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 space-y-3 transition"
                            >
                                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-lg font-bold">{title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                    {desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </motion.section>

            <motion.section
                {...sectionReveal}
                className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16"
            >
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                        Built for Players & Facility Owners
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-2">
                        Reliable scheduling tools whether you are organizing a
                        match or managing a sports complex
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            Icon: ShieldCheck,
                            title: "Verified Listings",
                            desc: "Every turf, court, and pool includes accurate capacity details, clear pricing, and real photos.",
                        },
                        {
                            Icon: Clock,
                            title: "Flexible Time Slots",
                            desc: "Morning practice or late-night floodlit games—pick hourly slots that fit your team schedule.",
                        },
                        {
                            Icon: Zap,
                            title: "Easy Venue Management",
                            desc: "Facility owners can list new venues, update hourly pricing, and manage slots from one clean dashboard.",
                        },
                    ].map(({ Icon, title, desc }, i) => (
                        <motion.div
                            key={title}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: "some" }}
                            transition={{ duration: 0.4, delay: i * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 space-y-3 transition"
                        >
                            <Icon className="w-8 h-8 text-emerald-600" />
                            <h3 className="text-lg font-bold">{title}</h3>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                                {desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>
        </div>
    );
}
