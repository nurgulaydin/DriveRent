import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        const user = await prisma.user.findUnique({
            where: { email },
        });

        if (!user) {
            return NextResponse.json(
                { message: "Kullanıcı bulunamadı" },
                { status: 401 }
            );
        }

        const isvalid = await bcrypt.compare(password, user.password);

        if (!isvalid) {
            return NextResponse.json(
                { message: "Şifre hatalı" },
                { status: 401 }
            );
        }

        const token = jwt.sign(
            { userId: user.id, email: user.email, name: user.name },
            process.env.JWT_SECRET!,
            { expiresIn: "1h" }
        );

        const response = NextResponse.json({ message: "Login Başarılı" });

        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 2,
        });

        return response;

    }
    catch (error) {
        return NextResponse.json(
            { message: "Sunucu hatası" },
            { status: 500 }
        );
    }

}