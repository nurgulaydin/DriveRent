"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const emptyUser = {
    email: "",
    password: "",
}

const LoginPage = () => {
    const [form, setForm] = useState(emptyUser);

    const router = useRouter();

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await fetch("/api/login", {
            method: "POST",
            body: JSON.stringify(form),
            headers: {
                "Content-Type": "application/json",
            },
        });

        const data = await res.json();
        console.log(data);

        if (res.ok) {
            router.push("/flights");
        }
        else {
            alert(data.message);
        }
    };
    return (
        <div className="flex justify-center items-center h-screen">
            <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 w-80"
            >
                <h1 className="text-2xl font-bold">Giriş Yap</h1>
                <input
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="border p-2  text-gray-600"
                    value={form.email}
                    onChange={handleChange}
                />
                <input
                    name="password"
                    type="password"
                    placeholder="Şifre"
                    className="border p-2 text-gray-600"
                    value={form.password}
                    onChange={handleChange}
                />
                <button className="border p-2 hover:text-gray-600">
                    Giriş Yap
                </button>
                <button
                    type="button"
                    onClick={() => router.push("/")}
                    className="border p-2 hover:text-gray-600"
                >
                    Şifremi Unuttum
                </button>
            </form>
        </div>
    )
}

export default LoginPage