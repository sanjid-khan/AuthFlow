"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { toast } from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [loading, setLoading] = React.useState(false);

  const onLogin = async (): Promise<void> => {
    if (buttonDisabled) return;

    try {
      setLoading(true);

      await axios.post("/api/users/login", user, {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      });

      toast.success("Login successful!");
      router.push("/profile");
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.error || error.message || "Login failed";
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const isValid = user.email.trim().length > 0 && user.password.trim().length > 0;
    setButtonDisabled(!isValid);
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 via-white to-violet-50 px-4">
      <div className="bg-white rounded-3xl border border-gray-100 p-10 w-full max-w-md shadow-xl shadow-purple-100/40">

        <div className="mb-8">
          <div className="w-10 h-10 bg-purple-700 rounded-2xl flex items-center justify-center mb-5">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
          </div>
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">Welcome back</h1>
          <p className="text-sm text-gray-400">Enter your credentials to continue</p>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:bg-white transition-all"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide" htmlFor="password">
                Password
              </label>
              <Link
                href="/forgotpassword"
                className="text-xs text-purple-700 font-medium hover:underline cursor-pointer"
              >
                Forgot password?
              </Link>
            </div>
            <input
              id="password"
              type="password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-gray-900 text-sm placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:bg-white transition-all"
            />
          </div>
        </div>

        <button
          onClick={onLogin}
          disabled={buttonDisabled || loading}
          className="w-full py-3 bg-purple-700 hover:bg-purple-800 active:scale-[0.98] text-white rounded-xl text-sm font-semibold tracking-wide transition-all duration-150 shadow-md shadow-purple-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <div className="flex items-center gap-3 my-6">
          <hr className="flex-1 border-gray-100" />
          <span className="text-xs text-gray-300">or</span>
          <hr className="flex-1 border-gray-100" />
        </div>

        <div className="space-y-4">
          <p className="text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-purple-700 font-bold hover:underline">
              Sign up
            </Link>
          </p>
          
          <div className="pt-2 border-t border-gray-50 text-center">
            <p className="text-xs text-gray-400">
              Already logged in but want to update? <br />
              <Link href="/changepassword" className="text-purple-600 font-medium hover:text-purple-800 transition-colors">
                Change your password here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}






