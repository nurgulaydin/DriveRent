import React from "react";
import IdleTimer from "@/components/IdleTimer";

export default function PanelLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <IdleTimer />
            {children}
        </>
    );
}