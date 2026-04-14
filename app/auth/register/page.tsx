"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const RegisterPage = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        setLoading(true);

        const res = await fetch("/api/register", {
            method: "POST",
            body: JSON.stringify({ name, email, password, confirmPassword }),
            headers: {
                "Content-Type": "application/json",
            },
        });

        const data = await res.json();
        setLoading(false);
        console.log(data);

        if (res.ok) {
            router.push("/auth/login");
        } else {
            alert(data.message);
        }
    };
    return (
        <div className="flex justify-center items-center h-screen">
            {loading && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/30 z-50">
                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent" />
                </div>
            )}
            <form
                onSubmit={handleRegister}
                className="flex flex-col gap-4 w-80"
            >
                <h1 className="text-2xl font-bold">Kayıt Ol</h1>
                <input
                    type="text"
                    placeholder="Ad Soyad"
                    className="border p-2  text-gray-600 "
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2  text-gray-600"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Şifre"
                    className="border p-2  text-gray-600"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Şifre Tekrar"
                    className="border p-2  text-gray-600"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button className="border p-2 hover:text-gray-600">
                    Kayıt Ol
                </button>
            </form>
        </div>
    )
}

export default RegisterPage 