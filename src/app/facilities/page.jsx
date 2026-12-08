"use client";

import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import FacilityCard from "@/components/FacilityCard";
import {
    Search,
    SlidersHorizontal,
    X,
    Sparkles,
    ArrowUpDown,
    MapPin,
} from "lucide-react";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

const categories = [
    "Football",
    "Badminton",
    "Swimming",
    "Tennis",
    "Cricket",
    "Basketball",
];

export default function AllFacilitiesPage() {
    const [facilities, setFacilities] = useState([]);
    const [search, setSearch] = useState("");
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [sortBy, setSortBy] = useState("featured");
    const [loading, setLoading] = useState(true);

    const toggleCategory = (type) => {
        setSelectedTypes((prev) =>
            prev.includes(type)
                ? prev.filter((item) => item !== type)
                : [...prev, type],
        );
    };

    useEffect(() => {
        setLoading(true);
        const params = new URLSearchParams();
        if (search.trim()) params.set("search", search.trim());
        if (selectedTypes.length > 0)
            params.set("types", selectedTypes.join(","));

        axios
            .get(`${serverUrl}/api/facilities?${params.toString()}`)
            .then((res) => {
                setFacilities(Array.isArray(res.data) ? res.data : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [search, selectedTypes]);

    const sortedFacilities = useMemo(() => {
        const list = [...facilities];
        if (sortBy === "price-asc") {
            return list.sort(
                (a, b) =>
                    Number(a.price_per_hour || 0) -
                    Number(b.price_per_hour || 0),
            );
        }
        if (sortBy === "price-desc") {
            return list.sort(
                (a, b) =>
                    Number(b.price_per_hour || 0) -
                    Number(a.price_per_hour || 0),
            );
        }
        if (sortBy === "capacity-desc") {
            return list.sort(
                (a, b) => Number(b.capacity || 0) - Number(a.capacity || 0),
            );
        }
        return list;
    }, [facilities, sortBy]);

    const hasFilters =
        Boolean(search.trim()) ||
        selectedTypes.length > 0 ||
        sortBy !== "featured";

    const clearAll = () => {
        setSearch("");
        setSelectedTypes([]);
        setSortBy("featured");
    };

    return (
        <div className="relative min-h-screen overflow-hidden">
            <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-72 rounded-full bg-emerald-500/10 blur-3xl" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8"
                >
                    <div className="space-y-2">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
                            <Sparkles className="w-3.5 h-3.5" /> Verified Arenas
                            & Courts
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                            All Sports Facilities
                        </h1>
                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
                            Discover football turfs, badminton courts, swimming
                            lanes, and tennis arenas with instant slot
                            selection.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 self-start md:self-auto px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
                        <MapPin className="w-4 h-4 text-emerald-500" />
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                            {loading
                                ? "Updating..."
                                : `${sortedFacilities.length} Venues Available`}
                        </span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 p-5 sm:p-6 mb-8 shadow-sm space-y-5"
                >
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        <div className="relative lg:col-span-8">
                            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search facility by name or arena..."
                                className="w-full pl-11 pr-10 py-2.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                            />
                            {search && (
                                <button
                                    type="button"
                                    onClick={() => setSearch("")}
                                    aria-label="Clear search"
                                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            )}
                        </div>

                        <div className="relative lg:col-span-4">
                            <ArrowUpDown className="w-4 h-4 text-emerald-500 absolute left-3.5 top-3.5 pointer-events-none" />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                aria-label="Sort facilities"
                                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/60 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition cursor-pointer"
                            >
                                <option value="featured">Sort: Featured</option>
                                <option value="price-asc">
                                    Price: Low to High
                                </option>
                                <option value="price-desc">
                                    Price: High to Low
                                </option>
                                <option value="capacity-desc">
                                    Capacity: High to Low
                                </option>
                            </select>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-500" />{" "}
                                Sports:
                            </span>
                            {categories.map((type) => {
                                const active = selectedTypes.includes(type);
                                return (
                                    <motion.button
                                        key={type}
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.96 }}
                                        type="button"
                                        onClick={() => toggleCategory(type)}
                                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                                            active
                                                ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-600 shadow-sm shadow-emerald-600/25"
                                                : "border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-950/40 text-slate-700 dark:text-slate-300 hover:border-emerald-500/50"
                                        }`}
                                    >
                                        {type}
                                    </motion.button>
                                );
                            })}
                        </div>

                        {hasFilters && (
                            <button
                                type="button"
                                onClick={clearAll}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition cursor-pointer"
                            >
                                <X className="w-3.5 h-3.5" /> Reset Filters
                            </button>
                        )}
                    </div>

                    <AnimatePresence>
                        {selectedTypes.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800"
                            >
                                <span className="text-xs text-slate-500">
                                    Active filters:
                                </span>
                                {selectedTypes.map((t) => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => toggleCategory(t)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 cursor-pointer"
                                    >
                                        <span>{t}</span>
                                        <X className="w-3 h-3" />
                                    </button>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div
                                key={i}
                                className="h-96 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-4 space-y-4 animate-pulse"
                            >
                                <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800" />
                                <div className="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-800" />
                                <div className="h-4 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
                                <div className="h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-800 mt-4" />
                            </div>
                        ))}
                    </div>
                ) : sortedFacilities.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sortedFacilities.map((item, idx) => (
                            <FacilityCard
                                key={item._id}
                                facility={item}
                                index={idx}
                            />
                        ))}
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-16 px-6 rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-dashed border-slate-300 dark:border-slate-700 space-y-3"
                    >
                        <p className="text-lg font-bold text-slate-800 dark:text-slate-200">
                            No matching facilities found
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                            Try searching a different venue name or clearing
                            some sport category filters.
                        </p>
                        {hasFilters && (
                            <button
                                type="button"
                                onClick={clearAll}
                                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition cursor-pointer"
                            >
                                Reset All Filters
                            </button>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
}
