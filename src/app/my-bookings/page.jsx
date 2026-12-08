"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import axios from "axios";
import { createAuthClient } from "better-auth/react";
import Swal from "sweetalert2";
import { toast } from "react-toastify";

const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000",
});

export default function MyBookingsPage() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isPending, user, router, pathname]);

  useEffect(() => {
    if (!user?.email) return;
    setLoading(true);
    axios
      .get(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/bookings`, {
        params: { email: user.email },
        withCredentials: true,
      })
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [user?.email]);

  const handleCancel = async (id) => {
    const result = await Swal.fire({
      title: "Cancel this booking?",
      text: "Your reserved slot will be released.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      confirmButtonText: "Cancel Booking",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/bookings/${id}`, {
        withCredentials: true,
      });
      setBookings((prev) => prev.filter((b) => b._id !== id));
      toast.success("Booking cancelled");
    } catch {
      toast.error("Could not cancel booking");
    }
  };

  if (isPending || !user) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-2xl sm:text-3xl font-extrabold mb-6">My Bookings</h1>

      {loading ? (
        <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      ) : bookings.length === 0 ? (
        <div className="p-10 text-center rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
          <p className="text-slate-500">You have no active bookings yet.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
                <th className="py-3.5 px-4">Facility</th>
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Time Slot</th>
                <th className="py-3.5 px-4">Hours</th>
                <th className="py-3.5 px-4">Total</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {bookings.map((booking) => (
                <tr key={booking._id}>
                  <td className="py-3.5 px-4 font-semibold">{booking.facility_name}</td>
                  <td className="py-3.5 px-4">{booking.booking_date}</td>
                  <td className="py-3.5 px-4">{booking.time_slot}</td>
                  <td className="py-3.5 px-4">{booking.hours}h</td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600">${booking.total_price}</td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      {booking.status || "pending"}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleCancel(booking._id)}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Cancel Booking
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}