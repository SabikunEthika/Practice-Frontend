import Link from "next/link";

export default function Home() {
    return (
        <section className="text-center py-20">

            <h1 className="text-4xl font-bold mb-4">
                Welcome to Product Explorer
            </h1>

            <p className="text-slate-600 mb-6">
                Browse and discover products from a public API.
            </p>

            <Link
                href="/products"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
                Explore Products
            </Link>

        </section>
    );
}