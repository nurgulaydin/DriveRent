import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";

export async function POST(req: Request) {  // req: Request, post metodunda body bilgisini içerir.

    try {
        const { email } = await req.json();
        const user = await prisma.user.findUnique({ where: { email } });

        // Güvenlik nedeniyle "Kullanıcı bulunamadı" demek yerine genel bir mesaj vermek daha iyidir.
        if (!user) {
            return NextResponse.json(
                { message: "Eğer e-posta sistemde kayıtlıysa, sıfırlama linki gönderilecektir." },
                { status: 200 }
            );
        }

        // Şifre sıfırlama için 15 dakikalık geçici bir token oluşturun
        const resetToken = jwt.sign(
            { userId: user.id, email: user.email, name: user.name },
            process.env.JWT_SECRET!,
            { expiresIn: "15m" }
        );

        // Sıfırlama linki (Frontend'de oluşturacağınız yeni şifre belirleme sayfası)
        const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/auth/reset-password?token=${resetToken}`;

        // E-posta gönderim ayarları (Nodemailer)
        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: Number(process.env.EMAIL_PORT),
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: `"DriveRent" <${process.env.EMAIL_USER}>`,
            to: user.email,
            subject: "Şifre Sıfırlama Talebi",
            html: `<p>Şifrenizi sıfırlamak için lütfen aşağıdaki linke tıklayın. Bu link 15 dakika geçerlidir.</p>
             <a href="${resetUrl}">${resetUrl}</a>`,
        });

        return NextResponse.json({
            message: "Eğer e-posta sistemde kayıtlıysa, sıfırlama linki gönderilecektir.",
        });

    } catch (error) {
        return NextResponse.json(
            { message: "Sunucu hatası oluştu." },
            { status: 500 }
        );
    }
}