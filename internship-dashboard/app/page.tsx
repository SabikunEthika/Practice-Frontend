import Link from "next/link";

export default function Home() {
    return (
        <section className="text-center py-20">

            <h1 className="text-3xl md:text-5xl font-bold mb-5">
                Find Your Next Internship
            </h1>

            <p className="max-w-xl mx-auto mb-8 text-slate-600 dark:text-slate-300">
                Explore sample internship opportunities,
                submit practice applications and track them
                in one place.
            </p>

            <Link
                href="/internships"
                className="inline-block bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition"
            >
                Explore Internships
            </Link>

        </section>
    );
}