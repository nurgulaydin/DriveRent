import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// JWT token'ın süresini güvenli bir şekilde kontrol eden fonksiyon
function isTokenExpired(token: string): boolean {
    try {
        // JWT yapısı: Header.Payload.Signature şeklindedir. Biz 2. parça olan Payload'u alıyoruz.
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

        // Edge Runtime uyumlu Buffer ile string'e çevirme ve JSON parse işlemi
        const jsonPayload = JSON.parse(Buffer.from(base64, 'base64').toString('utf-8'));

        // Eğer token içinde exp (bitiş süresi) yoksa süresi geçmiş say
        if (!jsonPayload.exp) return true;

        const currentTime = Math.floor(Date.now() / 1000); // Saniye cinsinden şu anki zaman
        return jsonPayload.exp < currentTime; // Süre geçmişse true döner
    } catch (error) {
        return true; // Token bozuk veya geçersizse de süresi geçmiş kabul et
    }
}

export function proxy(request: NextRequest) {

    // Cookieden tokenı oku
    const token = request.cookies.get("token")?.value;

    // 1. DURUM: Token var ama süresi dolmuş! 
    // Kullanıcı giriş yapmıştı ama süresi bittiği için login sayfasına fırlatıyoruz ve eski tokenı temizliyoruz.
    if (token && isTokenExpired(token)) {
        const response = NextResponse.redirect(new URL("/auth/login", request.url));
        response.cookies.delete("token");
        return response;
    }

    // 2. DURUM: Token hiç yok! // Kullanıcı tamamen misafir. Uçuşları görmesine ve bilet almasına izin veriyoruz.
    if (!token) {
        return NextResponse.next();
    }

    // 3. DURUM: Token var ve hala geçerli! // Giriş yapmış üye kullanıcı, sorunsuz şekilde devam edebilir.
    return NextResponse.next();
}

// matcher (Eşleştirici) kodun en başında, her şeyden önce çalışır. Sadece korumak istediğiniz URL kalıplarını buraya yazın. 
export const config = {
    matcher: [
        // Şu anki 'flights' sayfanız ve ileride ekleyeceğiniz tüm yeni panel sayfaları için örn:"/biletler/:path*"
        "/flights/:path*",
    ],
};


/*
 * NEXT.JS MIDDLEWARE (proxy.ts) DOSYASI
 * 
 * ÖNCELİK SIRASI: Next.js mimarisinde en yüksek önceliğe sahiptir. İstek henüz sayfalara (page.tsx) veya API'ye ulaşmadan önce 
 * ilk olarak bu katmanda karşılanır ve havada işlenir.
 * 
 * GÖREVİ: Kullanıcının panel sayfalarına erişimini denetleyen merkezi bir güvenlik kapısıdır.
 * 
 * ÇALIŞMA MANTIĞI: 
 *  1. Kullanıcı bir sayfaya tıklar -> Next.js önce en alttaki "matcher" listesine bakar.
 *  2. Eğer URL listede varsa (Örn: /flights), bu dosyadaki kod tetiklenir.
 *  3. Tarayıcı çerezlerinde (cookie) 1 saatlik token duruyorsa geçişe izin verilir.
 *  4. Token süresi dolup silindiyse, sayfa yüklenmeden kullanıcı anında "/auth/login"e fırlatılır.
 */