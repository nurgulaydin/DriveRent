import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";

export async function DELETE() {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get("token")?.value;

        if (!token) {
            return NextResponse.json(
                { ok: false, message: "Hesap Bulunamadı" },
                { status: 401 }
            );
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!
        ) as {
            userId: number;
            email: string;
            name: string;
        };

        await prisma.user.delete({
            where: {
                id: decoded.userId,
            },
        });

        cookieStore.set("token", "", {
            httpOnly: true,
            expires: new Date(0),
            path: "/",
        });

        return NextResponse.json({
            ok: true,
            message: "Hesap başarıyla silindi",
        });

    } catch (error) {
        return NextResponse.json(
            { ok: false, message: "Sunucu hatası" },
            { status: 500 }
        );
    }

}