"use client";

import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { Application } from "../types/internship";

type Theme = "light" | "dark";

interface AppContextType {
    theme: Theme;
    toggleTheme: () => void;
    applications: Application[];
    addApplication: (application: Application) => void;
}

export const AppContext =
    createContext<AppContextType | null>(null);

export function AppProvider({
    children
}: {
    children: ReactNode;
}) {

    const [theme, setTheme] = useState<Theme>("light");

    const [applications, setApplications] =
        useState<Application[]>([]);

    function toggleTheme() {
        setTheme(prev =>
            prev === "light" ? "dark" : "light"
        );
    }

    function addApplication(application: Application) {
        setApplications(prev => {
            const existing = prev.find(
                item => item.internshipId === application.internshipId
            );

            if (existing) {
                return prev;
            }

            return [...prev, application];
        });
    }

    return (
        <AppContext.Provider
            value={{
                theme,
                toggleTheme,
                applications,
                addApplication
            }}
        >
            <div className={`${theme} min-h-screen flex flex-col bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100`}>
                {children}
            </div>
        </AppContext.Provider>
    );
}