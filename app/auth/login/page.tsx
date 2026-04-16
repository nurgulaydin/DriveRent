"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const LoginPage = () => {
        const [email, setEmail] = useState("");
        const [password, setPassword] = useState("");
    return (
        <div className="flex justify-center items-center h-screen">
            <form
                className="flex flex-col gap-4 w-80"
            >
                <h1 className="text-2xl font-bold">Giriş Yap</h1>
                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2  text-gray-600"
                    onChange={(e) => {setEmail(e.target.value)}}
                />
                <input
                    type="password"
                    placeholder="Şifre"
                    className="border p-2 text-gray-600"
                    onChange={(e) => {setPassword(e.target.value)}}
                />
                <button className="border p-2 hover:text-gray-600">
                    Giriş Yap
                </button>
            </form>
        </div>
    )
}

export default LoginPage