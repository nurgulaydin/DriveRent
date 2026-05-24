import { cookies } from "next/headers";

export async function POST() {

    try {
        const cookieStore = await cookies();

        cookieStore.set("token", "", {
            httpOnly: true,
            expires: new Date(0),    // 1970 tarihi. Geçmiş olduğu için browser cookie'yi yok eder.
            path: "/",
        });

        return Response.json({ ok: true });

    } catch {

        return Response.json(
            { ok: false },
            { status: 500 }
        );
    }
}

