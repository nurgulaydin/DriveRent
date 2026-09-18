"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LuPlaneTakeoff } from "react-icons/lu";
import NavbarAuth from "@/components/NavbarAuth";

const emptyUser = {
    email: "",
    password: "",
}

const LoginPage = () => {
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setMessage("");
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
            setMessage("Giriş başarılı! Ana sayfaya yönlendiriliyorsunuz...");
            // Kullanıcıyı yönlendirmeden hemen önce telsizden "session-updated" anonsunu fırlatıyoruz, bu anons useSession'ı tetikleyecek ve arka planda ismi çektirecek.
            window.dispatchEvent(new Event("session-updated"));
            setTimeout(() => router.push("/flights"), 2000);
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
                        onSubmit={handleSubmit}
                        className="flex flex-col gap-4 w-80"
                    >
                        <div className="flex gap-2">
                            <LuPlaneTakeoff size={40} />
                            <h1 className="text-2xl font-bold p-3">Giriş Yap</h1>
                        </div>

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
                        <button className="bg-green-500 rounded text-white font-semibold  p-2 hover:bg-green-600">
                            Giriş Yap
                        </button>
                        <button
                            type="button"
                            onClick={() => router.push("/auth/forgot-password")}
                            className="bg-blue-500 rounded text-white p-2 font-semibold hover:bg-blue-600"
                        >
                            Şifremi Unuttum
                        </button>

                        {message && <p className="text-center text-sm font-medium text-green-600 mt-2">{message}</p>}
                    </form>
                </div>
            </div>
        </div>
    )
}

export default LoginPage