import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import { AppProvider } from "../context/AppContext";
import "./globals.css";

export const metadata = {
    title: "InternTrack",
    description: "A sample internship application dashboard"
};

export default function RootLayout({
    children
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en">
            <body>

                <AppProvider>

                    <Navbar />

                    <main className="w-full max-w-6xl mx-auto p-6 flex-1">
                        {children}
                    </main>

                    <footer className="bg-slate-900 text-white text-center p-5">
                        InternTrack © 2026
                    </footer>

                </AppProvider>

            </body>
        </html>
    );
}