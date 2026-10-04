"use client";
import React, { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const ResetPassForm = () => {

  const router = useRouter();
  const searchParams = useSearchParams();    // URL'deki ?token=... değerini güvenli bir şekilde çeker.
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    // Şifrelerin eşleşme kontrolü
    if (password !== confirmPassword) {
      setError("Şifreler birbiriyle eşleşmiyor.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password }),
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Şifreniz başarıyla güncellendi! Giriş sayfasına yönlendiriliyorsunuz...");
        setTimeout(() => router.push("/auth/login"), 2000);               // 2 saniye sonra kullanıcıyı login ekranına yönlendirir
      }
      else if (res.status === 401 && data.error === "AUTH_EXPIRED") {
        alert(data.message)
        setTimeout(() => { router.replace("/auth/login") }, 2000)
      }
      else {
        setError(data.message || "Bir hata oluştu.");
      }

    }
    catch (err) {
      setError("Sunucuya bağlanılamadı.");
    }
    finally {
      setLoading(false);
    }
  };


  return (
    <div className="relative flex justify-center items-center min-h-[calc(100vh-8.5rem)] overflow-hidden bg-slate-100">

      {/* Arka plan görseli */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-80"
        style={{
          backgroundImage: "url('/images/hero-car.jpg')",
        }}
      />

      {/* Görselin üzerindeki karartma */}
      <div className="absolute inset-0 bg-slate-950/40" />

      <div className="relative z-10 w-full max-w-100 rounded-2xl border border-white/70 bg-white/90 p-8 shadow-2xl backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
          <div className="flex gap-2 items-center mb-2">
            <h1 className="text-2xl font-bold">Yeni Şifre Belirle</h1>
          </div>

          <input
            type="password"
            placeholder="Yeni Şifre"
            className="border rounded p-2 text-gray-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={loading}
          />

          <input
            type="password"
            placeholder="Yeni Şifre (Tekrar)"
            className="border rounded p-2 text-gray-600"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-red-700 rounded text-white p-2 font-semibold hover:bg-red-800 transition-colors disabled:bg-gray-400"
          >
            {loading ? "Güncelleniyor..." : "Şifreyi Güncelle"}
          </button>

          {error && <p className="text-center text-sm font-medium text-red-600 mt-2">{error}</p>}
          {message && <p className="text-center text-sm font-medium text-green-600 mt-2">{message}</p>}
        </form>
      </div>
    </div>
  )
}

// Next.js App Router mimarisinde, sayfa içinde useSearchParams() kullanılıyorsa bileşenin mutlaka bir <Suspense> bloğu ile sarmalanması gerekir. 
// Aksi takdirde Next.js derleme (build) aşamasında veya çalışma anında hata fırlatır.

// <Suspense>, URL'deki token değeri tarayıcı tarafından tamamen okunup çözülene kadar formun hata vermesini engeller ve ekranda geçici 
// olarak belirlediğiniz bir yükleniyor yazısı (fallback) gösterir. Token hazır olduğunda ise formu ekrana getirir.

export default function ResetPassPage() {
  return (
    // fallback: Tarayıcı URL'deki token parametresini tamamen çözene kadar ekranda geçici olarak gösterilecek yükleniyor arayüzünü (HTML) temsil eder.
    <Suspense fallback={<div className="flex justify-center items-center min-h-screen">Yükleniyor...</div>}>
      {/* URL hazır olduğunda asıl form bileşenimiz yüklenir ve tokenı güvenle okur */}
      <ResetPassForm />
    </Suspense>
  );
}

