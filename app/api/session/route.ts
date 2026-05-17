import { cookies } from "next/headers";

export async function GET() {
    const cookieStore = await cookies();

    const token = cookieStore.get("token");

    if (!token) {
        return Response.json({ loggedIn: false }, { status: 401 });
    }

    return Response.json({ loggedIn: true });
}