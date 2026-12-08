"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, usePathname } from "next/navigation";
import axios from "axios";
import { createAuthClient } from "better-auth/react";
import { toast } from "react-toastify";
import { MapPin, Users, Clock, Mail } from "lucide-react";

const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000",
});

export default function FacilityDetailsPage() {
    const { id } = useParams();
    const router = useRouter();
    const pathname = usePathname();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const [facility, setFacility] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingDate, setBookingDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [hours, setHours] = useState(1);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!isPending && !user) {
            router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        }
    }, [isPending, user, router, pathname]);

    useEffect(() => {
        if (!user || !id) return;
        setLoading(true);
        axios
            .get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/facilities/${id}`, {
                withCredentials: true,
            })
            .then((res) => {
                setFacility(res.data);
                if (res.data?.available_slots?.length > 0) {
                    setTimeSlot(res.data.available_slots[0]);
                }
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }, [user, id]);

    if (isPending || loading) {
        return (
            <div className="min-h-[65vh] flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (!facility) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-16 text-center">
                <h2 className="text-2xl font-bold">Facility not found</h2>
            </div>
        );
    }

    const totalPrice =
        Number(facility.price_per_hour || 0) * Number(hours || 1);

    const handleBooking = async (e) => {
        e.preventDefault();
        if (!bookingDate || !timeSlot) {
            toast.error("Please select a date and time slot");
            return;
        }

        setSubmitting(true);
        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/api/bookings`,
                {
                    facility_id: facility._id,
                    facility_name: facility.name,
                    user_email: user.email,
                    booking_date: bookingDate,
                    time_slot: timeSlot,
                    hours: Number(hours),
                    total_price: totalPrice,
                },
                { withCredentials: true },
            );
            setSubmitting(false);
            toast.success("Booking confirmed!");
            router.push("/my-bookings");
        } catch {
            setSubmitting(false);
            toast.error("Could not complete booking");
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="h-72 sm:h-96 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                        <img
                            src={facility.image}
                            alt={facility.name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="px-3 py-1 rounded-lg text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                                {facility.facility_type}
                            </span>
                            <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                                ${facility.price_per_hour} / hour
                            </span>
                        </div>

                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                            {facility.name}
                        </h1>

                        <div className="flex flex-wrap gap-5 text-sm text-slate-600 dark:text-slate-400">
                            <span className="flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-emerald-600" />{" "}
                                {facility.location}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Users className="w-4 h-4 text-emerald-600" />{" "}
                                Capacity: {facility.capacity} people
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Mail className="w-4 h-4 text-emerald-600" />{" "}
                                {facility.owner_email}
                            </span>
                        </div>

                        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed pt-2">
                            {facility.description}
                        </p>

                        <div className="pt-2">
                            <p className="text-sm font-bold mb-2 flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-emerald-600" />{" "}
                                Available Slots
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {(facility.available_slots || []).map(
                                    (slot, idx) => (
                                        <span
                                            key={idx}
                                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                                        >
                                            {slot}
                                        </span>
                                    ),
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 h-fit">
                    <h2 className="text-xl font-extrabold mb-4">
                        Book This Facility
                    </h2>
                    <form onSubmit={handleBooking} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold mb-1.5">
                                Booking Date
                            </label>
                            <input
                                type="date"
                                required
                                value={bookingDate}
                                onChange={(e) => setBookingDate(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-1.5">
                                Time Slot
                            </label>
                            <select
                                value={timeSlot}
                                onChange={(e) => setTimeSlot(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                            >
                                {(facility.available_slots || []).map(
                                    (slot, idx) => (
                                        <option key={idx} value={slot}>
                                            {slot}
                                        </option>
                                    ),
                                )}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-1.5">
                                Duration (Hours)
                            </label>
                            <input
                                type="number"
                                min="1"
                                max="12"
                                required
                                value={hours}
                                onChange={(e) => setHours(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                            />
                        </div>

                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between">
                            <span className="text-sm font-semibold">
                                Total Price
                            </span>
                            <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                                ${totalPrice}
                            </span>
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition cursor-pointer disabled:opacity-60"
                        >
                            {submitting ? "Booking..." : "Confirm Booking"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
