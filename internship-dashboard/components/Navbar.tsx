"use client";

import Link from "next/link";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Navbar() {
    const context = useContext(AppContext);

    if (!context) {
        return null;
    }

    const { theme, toggleTheme } = context;

    return (
        <header className="bg-slate-900 text-white p-5">

            <nav
                aria-label="Main navigation"
                className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4"
            >

                <Link href="/" className="text-xl font-bold">
                    InternTrack
                </Link>

                <div className="flex flex-wrap justify-center gap-5">

                    <Link href="/" className="hover:underline">
                        Home
                    </Link>

                    <Link href="/internships" className="hover:underline">
                        Internships
                    </Link>

                    <Link href="/applications" className="hover:underline">
                        My Applications
                    </Link>

                </div>

                <button
                    onClick={toggleTheme}
                    className="border border-white rounded-lg px-4 py-2 hover:bg-slate-700"
                >
                    {theme === "light" ? "Dark Mode" : "Light Mode"}
                </button>

            </nav>
        </header>
    );
}