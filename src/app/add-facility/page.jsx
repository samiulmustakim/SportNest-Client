"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";
import { createAuthClient } from "better-auth/react";
import { toast } from "react-toastify";

const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000",
});

export default function AddFacilityPage() {
    const router = useRouter();
    const pathname = usePathname();
    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const [name, setName] = useState("");
    const [facilityType, setFacilityType] = useState("Football");
    const [image, setImage] = useState("");
    const [location, setLocation] = useState("");
    const [pricePerHour, setPricePerHour] = useState("");
    const [capacity, setCapacity] = useState("");
    const [slotsText, setSlotsText] = useState(
        "08:00 AM - 09:00 AM, 05:00 PM - 06:00 PM, 07:00 PM - 08:00 PM",
    );
    const [description, setDescription] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!isPending && !user) {
            router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
        }
    }, [isPending, user, router, pathname]);

    if (isPending || !user) {
        return (
            <div className="min-h-[65vh] flex items-center justify-center">
                <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);

        const slotsArray = slotsText
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean);

        try {
            await axios.post(
                `${process.env.NEXT_PUBLIC_SERVER_URL}/api/facilities`,
                {
                    name,
                    facility_type: facilityType,
                    image,
                    location,
                    price_per_hour: Number(pricePerHour),
                    capacity: Number(capacity),
                    available_slots: slotsArray,
                    description,
                    owner_email: user.email,
                },
                { withCredentials: true },
            );
            setSubmitting(false);
            toast.success("Facility added successfully!");
            router.push("/manage-facilities");
        } catch {
            setSubmitting(false);
            toast.error("Failed to add facility");
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
                <h1 className="text-2xl font-extrabold mb-6">
                    Add New Facility
                </h1>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold mb-1.5">
                                Facility Name
                            </label>
                            <input
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. City Arena 5v5 Turf"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-1.5">
                                Facility Type
                            </label>
                            <select
                                value={facilityType}
                                onChange={(e) =>
                                    setFacilityType(e.target.value)
                                }
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                            >
                                <option value="Football">Football</option>
                                <option value="Badminton">Badminton</option>
                                <option value="Swimming">Swimming</option>
                                <option value="Tennis">Tennis</option>
                                <option value="Cricket">Cricket</option>
                                <option value="Basketball">Basketball</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-1.5">
                            Image URL
                        </label>
                        <input
                            type="url"
                            required
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                            placeholder="https://images.unsplash.com/..."
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-semibold mb-1.5">
                                Location
                            </label>
                            <input
                                type="text"
                                required
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                placeholder="Dhaka"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-1.5">
                                Price Per Hour ($)
                            </label>
                            <input
                                type="number"
                                min="1"
                                required
                                value={pricePerHour}
                                onChange={(e) =>
                                    setPricePerHour(e.target.value)
                                }
                                placeholder="35"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-1.5">
                                Capacity
                            </label>
                            <input
                                type="number"
                                min="1"
                                required
                                value={capacity}
                                onChange={(e) => setCapacity(e.target.value)}
                                placeholder="12"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-1.5">
                            Available Slots (comma separated)
                        </label>
                        <input
                            type="text"
                            required
                            value={slotsText}
                            onChange={(e) => setSlotsText(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-1.5">
                            Description
                        </label>
                        <textarea
                            rows="4"
                            required
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Write details about turf quality, lighting, amenities..."
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold transition cursor-pointer disabled:opacity-60"
                    >
                        {submitting ? "Saving..." : "Add Facility"}
                    </button>
                </form>
            </div>
        </div>
    );
}
