"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

const emptyUser = {
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
}

const RegisterPage = () => {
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

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        const res = await fetch("/api/register", {
            method: "POST",
            body: JSON.stringify(form),
            headers: {
                "Content-Type": "application/json",
            },
        });

        const data = await res.json();
        console.log(data);

        if (res.ok) {
            router.push("/auth/login");
        } else {
            alert(data.message);
        }
    };
    return (
        <div className="flex justify-center items-center h-screen">
            <form
                onSubmit={handleRegister}
                className="flex flex-col gap-4 w-80"
            >
                <h1 className="text-2xl font-bold">Kayıt Ol</h1>
                <input
                    name="name"
                    type="text"
                    placeholder="Ad Soyad"
                    className="border p-2  text-gray-600 "
                    value={form.name}
                    onChange={handleChange}
                />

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
                    className="border p-2  text-gray-600"
                    value={form.password}
                    onChange={handleChange}
                />

                <input
                    name="confirmPassword"
                    type="password"
                    placeholder="Şifre Tekrar"
                    className="border p-2  text-gray-600"
                    value={form.confirmPassword}
                    onChange={handleChange}
                />

                <button className="border p-2 hover:text-gray-600">
                    Kayıt Ol
                </button>
            </form>
        </div>
    )
}

export default RegisterPage 