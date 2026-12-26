"use client";

export default function ErrorPage() {
    return (
        <section className="text-center p-10">

            <h1 className="text-xl font-bold">
                Something went wrong.
            </h1>

            <button
                onClick={() => window.location.reload()}
                className="bg-blue-700 text-white p-3 rounded-lg mt-5"
            >
                Try Again
            </button>

        </section>
    );
}