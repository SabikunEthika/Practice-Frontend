"use client";

export default function ErrorPage() {
    return (
        <section className="text-center p-10">

            <h2 className="text-xl font-bold text-red-600">
                Something went wrong.
            </h2>

            <p className="my-4">
                Unable to load product information.
            </p>

            <button
                onClick={() => window.location.reload()}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
                Try Again
            </button>

        </section>
    );
}