import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import "./globals.css";

export default function RootLayout({
    children
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en">
            <body className="bg-slate-100 text-slate-800 min-h-screen flex flex-col">

                <Navbar />

                <main className="max-w-6xl w-full mx-auto p-6 flex-1">
                    {children}
                </main>

                <footer className="bg-slate-900 text-white text-center p-5">
                    © 2026 Product Explorer
                </footer>

            </body>
        </html>
    );
}