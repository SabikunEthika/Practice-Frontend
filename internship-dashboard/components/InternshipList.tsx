"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Internship } from "../types/internship";

function InternshipCard({
    internship
}: {
    internship: Internship;
}) {
    return (
        <article className="min-w-0 bg-white dark:bg-slate-800 p-6 rounded-xl shadow border border-slate-200 dark:border-slate-700">

            <Image
                src={internship.image}
                alt={`Sample contact: ${internship.contact}`}
                width={80}
                height={80}
                loading="lazy"
                className="rounded-full mb-4"
            />

            <h2 className="text-xl font-bold mb-2">
                {internship.title}
            </h2>

            <p className="text-slate-600 dark:text-slate-300 mb-4">
                {internship.company}
            </p>

            <Link
                href={`/internships/${internship.id}`}
                className="text-blue-700 dark:text-blue-300 font-semibold hover:underline"
            >
                View Details: {internship.title}
            </Link>

        </article>
    );
}

export default function InternshipList() {

    const [internships, setInternships] =
        useState<Internship[]>([]);

    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const searchRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        let active = true;

        async function loadInternships() {
            try {
                const response = await fetch("/api/internships");

                if (!response.ok) {
                    throw new Error("HTTP Error: " + response.status);
                }

                const data: Internship[] = await response.json();

                if (active) {
                    setInternships(data);
                }

            } catch (error) {
                if (active) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "Something went wrong"
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        loadInternships();

        return () => {
            active = false;
        };

    }, []);

    const filteredInternships = internships.filter(internship =>
        internship.title.toLowerCase().includes(search.toLowerCase()) ||
        internship.company.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <section>

            <label htmlFor="search">
                Search Internships
            </label>

            <div className="flex flex-wrap gap-3 mt-2 mb-6">

                <input
                    id="search"
                    ref={searchRef}
                    value={search}
                    onChange={event =>
                        setSearch(event.target.value)
                    }
                    placeholder="Search by title or company"
                    className="w-full md:w-96 border border-slate-400 rounded-lg p-3 bg-white dark:bg-slate-800"
                />

                <button
                    onClick={() => {
                        setSearch("");

                        if (searchRef.current) {
                            searchRef.current.focus();
                        }
                    }}
                    className="bg-blue-700 text-white rounded-lg px-5 py-3"
                >
                    Clear
                </button>

            </div>

            {loading && (
                <p role="status">Loading internships...</p>
            )}

            {error && (
                <div role="alert">

                    <p>{error}</p>

                    <button
                        onClick={() => window.location.reload()}
                        className="mt-3 underline"
                    >
                        Try Again
                    </button>

                </div>
            )}

            {!loading && !error && (
                <>

                    <p aria-live="polite" className="mb-4">
                        {filteredInternships.length} internships found
                    </p>

                    {filteredInternships.length === 0 && (
                        <p>No internships found.</p>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                        {filteredInternships.map(internship => (
                            <InternshipCard
                                key={internship.id}
                                internship={internship}
                            />
                        ))}

                    </div>

                </>
            )}

        </section>
    );
}