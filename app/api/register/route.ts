import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, password, confirmPassword } = body;

        if (!name || !email || !password || !confirmPassword) {
            return NextResponse.json(
                { message: "Tüm alanları doldurun" },
                { status: 400 }
            );
        }
        if (password !== confirmPassword) {
            return NextResponse.json(
                { message: "Şifreler eşleşmiyor" },
                { status: 400 }
            );
        }
        if (password.length < 6) {
            return NextResponse.json(
                { message: "Şifre en az 6 karakter olmalı" },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });
        if (existingUser) {
            return NextResponse.json(
                { message: "Email zaten kayıtlı" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
            },
        });

        return NextResponse.json({
            message: "Kayıt başarılı",
        });
    }
    catch (error) {
        return NextResponse.json(
            { message: "Sunucu hatası" },
            { status: 500 }
        );
    }
}