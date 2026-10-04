"use client";
import IdleTimer from "@/components/IdleTimer";
import { useSession } from "@/hooks/useSession";


export default function PanelLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    const { user, setUser } = useSession();

    return (
        <>
            <IdleTimer user={user} setUser={setUser} />
            <main className="flex flex-1">
                {children}
            </main>
        </>
    );
}
