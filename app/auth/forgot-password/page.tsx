"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LuPlaneTakeoff } from "react-icons/lu";
import NavbarAuth from "@/components/NavbarAuth";

const ForgotPassPage = () => {

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("/api/forgot-password", {
            method: "POST",
            body: JSON.stringify({ email }),
            headers: { "Content-Type": "application/json" },
        });

        const data = await res.json();

        if (res.status === 401 && data.error === "AUTH_EXPIRED") {
            alert(data.message)
            setTimeout(() => { router.replace("/auth/login") }, 1000)
            return
        }
        if (!res.ok) {
            console.error(data)
            return
        }

        setMessage(data.message);
    };

    return (
        <div className="min-h-screen bg-gray-220">
            <NavbarAuth />
            <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
                <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">             {/* Kullanıcı bu formu göndermek istediğinde onSubmit sayesinde handleSubmit isimli fonksiyon çalışır. Butonu kullanır veya enter yaparsa */}
                        <div className="flex gap-2">
                            <LuPlaneTakeoff size={40} />
                            <h1 className="text-2xl font-bold p-1">Şifremi Unuttum</h1>
                        </div>

                        <input
                            type="email"
                            placeholder="E-mail adresiniz"
                            className="border rounded p-2 text-gray-600"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <button className="bg-blue-600 rounded text-white p-2 font-semibold hover:bg-blue-700">
                            Sıfırlama Linki Gönder
                        </button>

                        <button
                            type="button"
                            onClick={() => router.push("/auth/login")}
                            className="text-sm text-gray-500 hover:underline"
                        >
                            Giriş Sayfasına Dön
                        </button>

                        {message && <p className="text-center text-sm font-medium mt-2 text-blue-600">{message}</p>}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default ForgotPassPage