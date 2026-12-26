"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import type { Product } from "../types/product";

interface ProductListProps {
    products: Product[];
}

export default function ProductList({
    products
}: ProductListProps) {

    const [search, setSearch] = useState("");

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(
            search.toLowerCase()
        )
    );

    return (
        <section>

            <label htmlFor="search">Search Products</label>

            <input
                id="search"
                value={search}
                onChange={event =>
                    setSearch(event.target.value)
                }
                placeholder="Search products"
                className="block w-full md:w-1/2 bg-white border border-slate-300 rounded-lg p-3 mt-2 mb-6"
            />

            <p className="mb-4">
                {filteredProducts.length} products found
            </p>

            {filteredProducts.length === 0 && (
                <p>No products found.</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {filteredProducts.map(product => (

                    <article
                        key={product.id}
                        className="bg-white rounded-xl shadow p-5"
                    >

                        <Image
                            src={product.thumbnail}
                            alt={product.title}
                            width={300}
                            height={300}
                            className="w-full h-48 object-contain"
                        />

                        <h2 className="text-xl font-bold mt-4">
                            {product.title}
                        </h2>

                        <p className="my-3">
                            ${product.price}
                        </p>

                        <Link
                            href={`/products/${product.id}`}
                            className="text-blue-600 font-semibold hover:underline"
                        >
                            View Details
                        </Link>

                    </article>

                ))}

            </div>

        </section>
    );
}