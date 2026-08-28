"use client";
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing");
  const [loading, setLoading] = useState(false);
  const [fetchingUser, setFetchingUser] = useState(false);

  const onLogout = async () => {
    try {
      setLoading(true);
      await axios.post("/api/users/logout");
      toast.success("Logout successful!");
      router.push("/login");
    } catch (error: any) {
      toast.error(error.message || "An error occurred during logout");
    } finally {
      setLoading(false);
    }
  };

  const getUserDetails = async () => {
    try {
      
      setFetchingUser(true);
      const res = await axios.get('/api/users/me');
      setData(res.data.data._id);
      toast.success("User details fetched successfully!");
    } catch (error: any) {
      toast.error("Failed to fetch user data");
    } finally {
      setFetchingUser(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-linear-to-tr from-gray-900 via-blue-900 to-gray-900 text-white p-4">
      
      <div className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-2xl shadow-2xl flex flex-col items-center w-full max-w-sm">
        
        <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mb-4 shadow-lg border-2 border-white/30">
           <span className="text-3xl font-bold">U</span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight">User Profile</h1>
        
        <div className="mt-4 p-3 bg-black/40 border border-white/5 rounded-xl w-full text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Status / ID</p>
            <h2 className="text-sm font-mono transition-all duration-500">
                {data === 'nothing' ? (
                  <span className="text-gray-400 italic">No Data Fetched</span>
                ) : (
                  <Link 
                    href={`/profile/${data}`}
                    className="text-green-400 hover:text-green-300 underline underline-offset-4"
                  >
                    {data}
                  </Link>
                )}
            </h2>
        </div>

        <p className="text-gray-400 mt-6 mb-6 text-center text-sm">Manage your secure account session</p>
        
        <div className="w-full space-y-4">
          
        
          <button
            onClick={getUserDetails}
            disabled={fetchingUser}
            className="w-full py-3 px-4 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 transition-all duration-300 transform active:scale-95 shadow-lg shadow-blue-500/20 border border-blue-400/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {fetchingUser ? "Fetching..." : "Get User Details"}
          </button>

          <button
            onClick={onLogout}
            disabled={loading}
            className={`w-full py-3 px-4 rounded-xl font-semibold transition-all duration-300 transform active:scale-95 flex justify-center items-center gap-2
              ${loading 
                ? "bg-gray-600 cursor-not-allowed" 
                : "bg-red-500 hover:bg-red-600 shadow-red-500/20 shadow-lg hover:shadow-red-500/40"
              }`}
          >
            {loading ? (
              <span className="animate-pulse">Logging out...</span>
            ) : (
              <span>Logout</span>
            )}
          </button>
        </div>
      </div>

      <p className="mt-8 text-sm text-gray-500">
        Secure Session • Next.js 14
      </p>
    </div>
  );
}

