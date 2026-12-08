"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import { MapPin, Users, Clock, ArrowUpRight, Sparkles } from "lucide-react";

export default function FacilityCard({ facility, glide = false, index = 0 }) {
    const { data: session } = authClient.useSession();
    const router = useRouter();

    const handleBookNow = () => {
        if (!session?.user) {
            router.push(
                `/login?redirect=${encodeURIComponent(`/facility/${facility._id}`)}`,
            );
            return;
        }
        router.push(`/facility/${facility._id}`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
                duration: 0.38,
                delay: glide ? 0 : Math.min(index * 0.05, 0.25),
                ease: "easeOut",
            }}
            whileHover={{ y: -7 }}
            className={`group relative h-full flex flex-col justify-between rounded-3xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800/90 overflow-hidden shadow-sm hover:border-emerald-500/50 hover:shadow-[0_20px_45px_-15px_rgba(16,185,129,0.3)] transition-all duration-300 ${
                glide ? "w-[315px] sm:w-[345px] shrink-0" : "w-full"
            }`}
        >
            <div>
                <div className="relative h-52 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
                    <img
                        src={
                            facility.image ||
                            "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=800&q=80"
                        }
                        alt={facility.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

                    <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-950/75 text-emerald-300 backdrop-blur-md border border-emerald-400/25">
                            {facility.facility_type}
                        </span>
                        {Number(facility.booking_count || 0) > 0 && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-200 backdrop-blur-md border border-amber-400/30">
                                <Sparkles className="w-3 h-3" /> Popular
                            </span>
                        )}
                    </div>

                    <div className="absolute bottom-3.5 right-3.5 px-3.5 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/15 text-right">
                        <span className="text-base font-extrabold text-emerald-400">
                            ${facility.price_per_hour}
                        </span>
                        <span className="text-[11px] text-slate-300 font-medium">
                            /hr
                        </span>
                    </div>
                </div>

                <div className="p-5 space-y-3">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white line-clamp-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {facility.name}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{facility.location}</span>
                    </p>

                    {facility.description && (
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {facility.description}
                        </p>
                    )}

                    <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs">
                        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 font-medium">
                            <Users className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>Cap: {facility.capacity}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300 font-medium">
                            <Clock className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>
                                {facility.available_slots?.length || 0} slots
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="px-5 pb-5 pt-1">
                <button
                    type="button"
                    onClick={handleBookNow}
                    className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-sm font-bold flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20 hover:shadow-emerald-600/35 transition cursor-pointer"
                >
                    <span>Book Now</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
            </div>
        </motion.div>
    );
}
