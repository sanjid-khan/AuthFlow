"use client";
import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function VerifyEmailPage() {

    const searchParams = useSearchParams();
    const token = searchParams.get("token") || "";

    const [verified, setVerified] = useState(false);
    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);

    const verifyUserEmail = async () => {
        try {
            setLoading(true);
            await axios.post('/api/users/verifyemail', { token });
            setVerified(true);
        } catch (error: any) {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

   
    useEffect(() => {
        if (token.length > 0) {
            verifyUserEmail();
        }
    }, [token]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 via-white to-violet-50 px-4">
            <div className="bg-white rounded-3xl border border-gray-100 p-10 w-full max-w-md shadow-xl shadow-purple-100/40 text-center">
                
                <div className="mb-8">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg ${
                        verified ? "bg-green-100 text-green-600 shadow-green-100" : 
                        error ? "bg-red-100 text-red-600 shadow-red-100" : 
                        "bg-purple-700 text-white shadow-purple-200"
                    }`}>
                        {loading ? (
                            <svg className="animate-spin h-8 w-8 text-white" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : verified ? (
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        ) : error ? (
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                        )}
                    </div>
                    
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">
                        {loading ? "Verifying..." : verified ? "Email Verified!" : error ? "Verification Failed" : "Verify Email"}
                    </h1>
                    <p className="text-sm text-gray-500 px-4">
                        {verified ? "Your account has been successfully verified. You can now access all features." : 
                         error ? "The link is invalid or has expired. Please try requesting a new verification email." : 
                         "We are processing your verification request. This will only take a moment."}
                    </p>
                </div>

                <div className="space-y-6">
                    <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                        <p className="text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Secure Token</p>
                        <p className="text-xs text-purple-600 font-mono break-all line-clamp-1">
                            {token ? token : "No token detected"}
                        </p>
                    </div>

                    {verified && (
                        <Link 
                            href="/login"
                            className="block w-full py-3.5 bg-purple-700 hover:bg-purple-800 text-white rounded-xl text-sm font-semibold shadow-md shadow-purple-200 transition-all active:scale-[0.98]"
                        >
                            Go to Login
                        </Link>
                    )}

                    {error && (
                        <button 
                            onClick={() => window.location.reload()}
                            className="block w-full py-3.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-red-100 transition-all active:scale-[0.98]"
                        >
                            Try Again
                        </button>
                    )}

                    <div className="pt-4">
                        <Link href="/login" className="text-xs text-gray-400 hover:text-purple-700 transition-colors">
                            Back to Welcome Page
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

