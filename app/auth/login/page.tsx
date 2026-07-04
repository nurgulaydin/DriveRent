"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LuPlaneTakeoff } from "react-icons/lu";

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
        <div className="flex justify-center items-center min-h-screen bg-gray-220">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-100">

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4 w-80"
                >
                    <div className="flex gap-2">
                        <LuPlaneTakeoff size={40}/>
                        <h1 className="text-2xl font-bold p-3">Giriş Yap</h1>
                    </div>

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
        </div>
    )
}

export default LoginPage