"use client";
import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ChangePasswordPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [passwords, setPasswords] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const onChangePassword = async () => {
        try {
            if (passwords.newPassword !== passwords.confirmPassword) {
                toast.error("New passwords do not match!");
                return;
            }

            setLoading(true);

            
            const { oldPassword, newPassword } = passwords;
            const response = await axios.post("/api/users/changepassword", {
                oldPassword,
                newPassword
            });

            toast.success(response.data.message);
            router.push("/profile");
        } catch (error: any) {
            toast.error(error.response?.data?.error || "Failed to change password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-50 via-white to-violet-50 px-4">
            <div className="bg-white rounded-3xl border border-gray-100 p-10 w-full max-w-md shadow-xl shadow-purple-100/40">
                <h1 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Change Password</h1>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Old Password</label>
                        <input
                            type="password"
                            value={passwords.oldPassword}
                            onChange={(e) => setPasswords({...passwords, oldPassword: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-purple-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">New Password</label>
                        <input
                            type="password"
                            value={passwords.newPassword}
                            onChange={(e) => setPasswords({...passwords, newPassword: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-purple-500 outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase mb-1.5">Confirm New Password</label>
                        <input
                            type="password"
                            value={passwords.confirmPassword}
                            onChange={(e) => setPasswords({...passwords, confirmPassword: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 focus:ring-2 focus:ring-purple-500 outline-none"
                        />
                    </div>
                    
                    <button
                        onClick={onChangePassword}
                        disabled={loading || !passwords.oldPassword || !passwords.newPassword || !passwords.confirmPassword}
                        className="w-full py-3 bg-purple-700 hover:bg-purple-800 text-white rounded-xl font-semibold transition-all disabled:opacity-50"
                    >
                        {loading ? "Updating..." : "Update Password"}
                    </button>
                </div>
            </div>
        </div>
    );
}


