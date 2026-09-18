"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LuPlaneTakeoff } from "react-icons/lu";
import NavbarAuth from "@/components/NavbarAuth";

const emptyUser = {
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
}

const RegisterPage = () => {
    const [form, setForm] = useState(emptyUser);
    const [message, setMessage] = useState("");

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

        setMessage("");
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
            setMessage("Hesabınız başarıyla oluşturuldu. Giriş sayfasına yönlendiriliyorsunuz...");
            setTimeout(() => router.push("/auth/login"), 2000);
        }
        else if (res.status === 401 && data.error === "AUTH_EXPIRED") {
            alert(data.message)
            setTimeout(() => { router.replace("/auth/login") }, 2000)
        }
        else {
            alert(data.message);
        }
    };
    return (
        <div className="min-h-screen bg-gray-220">
            <NavbarAuth />
            <div className="flex justify-center items-center min-h-[calc(100vh-4rem)]">
                <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-100">
                    <form
                        onSubmit={handleRegister}
                        className="flex flex-col gap-4 w-80"
                    >
                        <div className="flex gap-2">
                            <LuPlaneTakeoff size={40} />
                            <h1 className="text-2xl font-bold p-3">Kayıt Ol</h1>
                        </div>

                        <input
                            name="name"
                            type="text"
                            placeholder="Ad Soyad"
                            className="border p-2 rounded text-gray-600 "
                            value={form.name}
                            onChange={handleChange}
                        />

                        <input
                            name="email"
                            type="email"
                            placeholder="E-mail"
                            className="border p-2 rounded text-gray-600"
                            value={form.email}
                            onChange={handleChange}
                        />

                        <input
                            name="password"
                            type="password"
                            placeholder="Şifre"
                            className="border p-2 rounded text-gray-600"
                            value={form.password}
                            onChange={handleChange}
                        />

                        <input
                            name="confirmPassword"
                            type="password"
                            placeholder="Şifre Tekrar"
                            className="border p-2 rounded text-gray-600"
                            value={form.confirmPassword}
                            onChange={handleChange}
                        />

                        <button className="bg-green-500 rounded text-white font-semibold  p-2 hover:bg-green-600">
                            Kayıt Ol
                        </button>

                        {message && <p className="text-center text-sm font-medium text-green-600 mt-2">{message}</p>}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default RegisterPage 