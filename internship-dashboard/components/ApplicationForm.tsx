"use client";

import { useState, useContext } from "react";
import type { FormEvent } from "react";

import { AppContext } from "../context/AppContext";
import { validateName } from "../utils/validation";
import type { Internship } from "../types/internship";

export default function ApplicationForm({
    internship
}: {
    internship: Internship;
}) {

    const context = useContext(AppContext);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    if (!context) {
        return null;
    }

    const { applications, addApplication } = context;

    const existing = applications.find(
        application => application.internshipId === internship.id
    );

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const validationError = validateName(name);

        if (validationError) {
            setError(validationError);
            return;
        }

        addApplication({
            internshipId: internship.id,
            title: internship.title,
            company: internship.company,
            name: name.trim(),
            email: email.trim()
        });

        setError("");
    }

    if (existing) {
        return (
            <p
                role="status"
                className="text-green-700 dark:text-green-300 font-semibold"
            >
                Application saved successfully.
            </p>
        );
    }

    return (
        <form
            aria-label="Application form"
            onSubmit={handleSubmit}
            className="max-w-lg flex flex-col gap-4 mt-6"
        >

            <label htmlFor="name">Full Name</label>

            <input
                id="name"
                value={name}
                onChange={event => {
                    setName(event.target.value);
                    setError("");
                }}
                required
                className="border border-slate-400 p-3 rounded-lg bg-white dark:bg-slate-800"
            />

            <label htmlFor="email">Email Address</label>

            <input
                id="email"
                type="email"
                value={email}
                onChange={event =>
                    setEmail(event.target.value)
                }
                required
                className="border border-slate-400 p-3 rounded-lg bg-white dark:bg-slate-800"
            />

            {error && (
                <p role="alert" className="text-red-700 dark:text-red-300">
                    {error}
                </p>
            )}

            <button
                type="submit"
                className="bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800"
            >
                Submit Application
            </button>

        </form>
    );
}