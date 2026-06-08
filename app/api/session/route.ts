import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function GET() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
        return NextResponse.json({ loggedIn: false }, { status: 401 });
    }

    try {

        // token doğrulama
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET!
        ) as {    // jwt.verify sonucu bu yapıda olacak.
            userId: string;
            email: string;
            name: string;
        };

        // User bilgisi döndür
        return NextResponse.json(
            {
                loggedIn: true,
                user: {
                    id: decoded.userId,
                    email: decoded.email,
                    name: decoded.name,
                },
            });


    } catch {
        // Token bozuksa
        return NextResponse.json(
            { loggedIn: false },
            { status: 401 }
        );
    }
}