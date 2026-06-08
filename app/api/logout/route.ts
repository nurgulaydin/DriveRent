import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {

    try {
        const cookieStore = await cookies();

        cookieStore.set("token", "", {
            httpOnly: true,
            expires: new Date(0),    // 1970 tarihi. Geçmiş olduğu için browser cookie'yi yok eder.
            path: "/",
        });

        return NextResponse.json({ ok: true });

    } catch {

        return NextResponse.json(
            { ok: false },
            { status: 500 }
        );
    }
}

