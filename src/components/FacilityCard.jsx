"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { authClient } from "@/lib/auth-client";
import axios from "axios";
import { toast } from "react-toastify";
import { FcGoogle } from "react-icons/fc";
import { Eye, EyeOff, ShieldCheck, Sparkles } from "lucide-react";

const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:8000";

function LoginForm() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    const searchParams = useSearchParams();
    const redirectPath = searchParams.get("redirect") || "/";

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await authClient.signIn.email({
                email,
                password,
            });

            if (error) {
                setLoading(false);
                toast.error(error.message || "Invalid email or password");
                return;
            }

            await axios
                .post(
                    `${serverUrl}/api/jwt`,
                    { email },
                    { withCredentials: true },
                )
                .catch(() => {});

            setLoading(false);
            toast.success("Welcome back to SportNest!");
            router.push(redirectPath);
        } catch (err) {
            setLoading(false);
            toast.error(err?.message || "Unable to connect to login service");
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await authClient.signIn.social({
                provider: "google",
                callbackURL: `${window.location.origin}${redirectPath}`,
            });
        } catch (err) {
            toast.error(err?.message || "Google sign-in failed");
        }
    };

    return (
        <div className="relative min-h-[84vh] flex items-center justify-center px-4 py-14 overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-teal-500/15 blur-3xl" />

            <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative z-10 w-full max-w-md rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800/80 p-8 shadow-xl"
            >
                <div className="text-center mb-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 mb-3">
                        <ShieldCheck className="w-3.5 h-3.5" /> Secure Member
                        Access
                    </span>
                    <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
                        Login to Your Account
                    </h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                        Book your favorite turf and manage your games
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-sm font-semibold mb-1.5">
                            Email
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-950/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-semibold mb-1.5">
                            Password
                        </label>
                        <div className="relative">
                            <input
                                type={showPass ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Enter your password"
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-slate-950/60 focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPass(!showPass)}
                                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                            >
                                {showPass ? (
                                    <EyeOff className="w-4 h-4" />
                                ) : (
                                    <Eye className="w-4 h-4" />
                                )}
                            </button>
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold shadow-md shadow-emerald-600/25 flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-60"
                    >
                        <Sparkles className="w-4 h-4" />
                        <span>{loading ? "Logging in..." : "Login"}</span>
                    </motion.button>
                </form>

                <div className="my-5 flex items-center gap-3">
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                    <span className="text-xs text-slate-400 uppercase">or</span>
                    <div className="h-px bg-slate-200 dark:bg-slate-800 flex-1" />
                </div>

                <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="button"
                    onClick={handleGoogleLogin}
                    className="w-full py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-slate-950/50 hover:bg-slate-50 dark:hover:bg-slate-800 font-semibold text-sm flex items-center justify-center gap-2.5 transition cursor-pointer"
                >
                    <FcGoogle className="w-5 h-5" />
                    Continue with Google
                </motion.button>

                <p className="text-center text-sm text-slate-600 dark:text-slate-400 mt-6">
                    New to SportNest?{" "}
                    <Link
                        href="/register"
                        className="text-emerald-600 font-semibold hover:underline"
                    >
                        Create an account
                    </Link>
                </p>
            </motion.div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-[60vh] flex items-center justify-center">
                    Loading...
                </div>
            }
        >
            <LoginForm />
        </Suspense>
    );
}
