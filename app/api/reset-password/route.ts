import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";


export async function POST(req: Request) {

    try {
        const { token, password } = await req.json();

        // veri eksikliği kontrolü
        if (!token || !password) {
            return NextResponse.json(
                { message: "Geçersiz istek. Eksik veya hatalı bilgi gönderildi." },
                { status: 400 }
            );
        }

        // Şifre uzunluğu kontrolü
        if (password.length < 6) {
            return NextResponse.json(
                { message: "Şifre en az 6 karakter olmalı" },
                { status: 400 }
            );
        }

        // Gelen token'ın geçerliliğini ve süresini kontrol et
        let decoded: any;
        try {
            // jwt.verify fonksiyonunu  tip güvenli (as) çalıştırıyoruz
            decoded = jwt.verify(token, process.env.JWT_SECRET!) as {
                userId: number;
                email: string;
                name: string;
            };
        } catch (err) {
            // Süresi bitmiş (15 dk geçmiş) veya değiştirilmiş tokenlar buraya düşer
            return NextResponse.json(
                { message: "Şifre sıfırlama linkinin süresi dolmuş veya bağlantı geçersiz." },
                { status: 401 }
            );
        }

        // Yeni gelen şifreyi veritabanına güvenli kaydetmek için hashle
        const hashedPassword = await bcrypt.hash(password, 10);

        // Prisma vasıtasıyla SQL Server (SKYVO) veritabanındaki kullanıcının şifresini güncelle
        await prisma.user.update({
            where: { id: decoded.userId },
            data: { password: hashedPassword },
        });

        return NextResponse.json({
            message: "Şifreniz başarıyla güncellendi.",
        });
    }
    catch (error) {

        console.error("Şifre sıfırlama API hatası:", error);
        return NextResponse.json(
            { message: "Sunucu hatası nedeniyle şifre güncellenemedi." },
            { status: 500 }
        );

    }
}