import Link from "next/link";

export default function NotFound() {
    return (
        <section className="text-center py-20">

            <h1 className="text-4xl font-bold mb-5">
                404 - Page Not Found
            </h1>

            <Link
                href="/"
                className="text-blue-700 dark:text-blue-300"
            >
                Back to Home
            </Link>

        </section>
    );
}