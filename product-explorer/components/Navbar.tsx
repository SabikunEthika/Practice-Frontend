import Link from "next/link";

function Navbar() {
    return (
        <nav className="bg-slate-900 text-white p-5 flex flex-wrap justify-between items-center gap-4">

            <h1 className="text-xl font-bold">
                Product Explorer
            </h1>

            <div className="flex gap-6">
                <Link href="/" className="hover:text-blue-300">
                    Home
                </Link>

                <Link href="/products" className="hover:text-blue-300">
                    Products
                </Link>
            </div>

        </nav>
    );
}

export default Navbar;