"use client";
import axios from "axios";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function ResetPasswordPage() {
   

    const searchParams = useSearchParams();
    const token = searchParams.get("token") || "";

    const [newPassword, setNewPassword] = useState("");
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async () => {
        if (!newPassword) {
            setError("Please enter a new password");
            return;
        }

        if (!token) {
            setError("Invalid or missing reset token");
            return;
        }

        try {
            setLoading(true);
            setError("");
            await axios.post('/api/users/resetpassword', { token, newPassword });
            setSuccess(true);
            setTimeout(() => router.push('/login'), 2000);
        } catch (error: any) {
            setError(error.response?.data?.error || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 via-white to-violet-50 px-4">
            <div className="bg-white rounded-3xl border border-gray-100 p-10 w-full max-w-md shadow-xl shadow-purple-100/40">
                
                <div className="mb-8 text-center">
                    <div className="w-12 h-12 bg-purple-700 rounded-2xl flex items-center justify-center mb-5 mx-auto shadow-lg shadow-purple-200">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-semibold text-gray-900 mb-2">Reset Password</h1>
                    <p className="text-sm text-gray-400">
                        {success ? "Success!" : "Please enter your new strong password."}
                    </p>
                </div>

                {success ? (
                    <div className="space-y-4">
                        <div className="p-4 bg-green-50 border border-green-100 rounded-2xl text-center">
                            <div className="flex items-center justify-center mb-2">
                                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            </div>
                            <p className="text-sm text-green-700 font-medium">
                                Password reset successful! <br /> Redirecting to login...
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div>
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5 ml-1">
                                New Password
                            </label>
                            <input
                                type="password"
                                placeholder="••••••••"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
                            />
                            {error && (
                                <div className="mt-3 p-3 bg-red-50 rounded-lg flex items-center gap-2 border border-red-100">
                                    <span className="text-xs text-red-600 font-medium">{error}</span>
                                </div>
                            )}
                        </div>

                        <button
                            onClick={handleSubmit}
                          
                            disabled={loading || !newPassword}
                            className="w-full py-3 bg-purple-700 hover:bg-purple-800 active:scale-[0.98] text-white rounded-xl text-sm font-semibold tracking-wide transition-all duration-150 shadow-md shadow-purple-200 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Resetting...
                                </span>
                            ) : "Reset Password"}
                        </button>

                        <div className="text-center">
                            <Link href="/login" className="text-xs text-gray-400 hover:text-purple-700 transition-colors">
                                Wait, I remember my password!
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

