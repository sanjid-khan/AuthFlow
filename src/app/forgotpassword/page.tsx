"use client";
import axios from "axios";
import React, { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        try {
            setLoading(true);
            setError("");
            await axios.post('/api/users/forgot-password', { email });
            setSent(true);
        } catch (error: any) {
            setError(error.response?.data?.error || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 via-white to-violet-50 px-4">
            <div className="bg-white rounded-3xl border border-gray-100 p-10 w-full max-w-md shadow-xl shadow-purple-100/40">
                
                <div className="mb-8">
                    <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-2xl flex items-center justify-center mb-5">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-semibold text-gray-900 mb-2">Forgot Password?</h1>
                    <p className="text-sm text-gray-400">
                        {sent ? "Instructions have been sent to your email." : "No worries, we'll send you reset instructions."}
                    </p>
                </div>

                {sent ? (
                    <div className="space-y-6">
                        <div className="p-4 bg-green-50 border border-green-100 rounded-xl text-center">
                            <p className="text-sm text-green-700 font-medium">
                                Check your email for the reset link!
                            </p>
                        </div>
                        <Link 
                            href="/login" 
                            className="block w-full py-3 bg-gray-900 hover:bg-black text-white text-center rounded-xl text-sm font-semibold transition-all"
                        >
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
                            />
                            {error && <p className="text-xs text-red-500 mt-2 ml-1">{error}</p>}
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={loading || !email || !email.includes("@")}
                            className="w-full py-3 bg-purple-700 hover:bg-purple-800 active:scale-[0.98] text-white rounded-xl text-sm font-semibold tracking-wide transition-all duration-150 shadow-md shadow-purple-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>

                        <div className="text-center">
                            <Link href="/login" className="text-sm text-purple-700 font-semibold hover:underline">
                                ← Back to Login
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

