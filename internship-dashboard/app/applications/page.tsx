"use client";

import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

export default function ApplicationsPage() {
    const context = useContext(AppContext);

    if (!context) {
        return null;
    }

    const { applications } = context;

    return (
        <section>

            <h1 className="text-3xl font-bold mb-4">
                My Applications
            </h1>

            <p className="mb-6">
                Total applications: {applications.length}
            </p>

            {applications.length === 0 && (
                <p>You have not submitted any applications.</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {applications.map(application => (

                    <article
                        key={application.internshipId}
                        className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow"

                    >

                        <h2 className="text-xl font-bold mb-3">
                            {application.title}
                        </h2>

                        <p>Company: {application.company}</p>
                        <p>Applicant: {application.name}</p>

                        <p className="break-all">
                            Email: {application.email}
                        </p>

                        <p className="mt-4 text-green-700 dark:text-green-300 font-semibold">
                            Status: Saved
                        </p>

                    </article>

                ))}

            </div>
        </section>
    );
}