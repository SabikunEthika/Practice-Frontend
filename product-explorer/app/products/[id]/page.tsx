import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProduct } from "../../../services/productService";

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default async function ProductPage({
    params
}: ProductPageProps) {

    const { id } = await params;

    const productId = Number(id);

    if (!Number.isInteger(productId) || productId < 1) {
        notFound();
    }

    const product = await getProduct(productId);

    if (!product) {
        notFound();
    }

    return (
        <article className="bg-white p-6 rounded-xl shadow">

            <Image
                src={product.thumbnail}
                alt={product.title}
                width={400}
                height={400}
                className="mx-auto max-w-full h-auto"
            />

            <h1 className="text-3xl font-bold mb-4">
                {product.title}
            </h1>

            <p className="mb-4">
                {product.description}
            </p>

            <p className="text-xl font-bold mb-6">
                ${product.price}
            </p>

            <Link
                href="/products"
                className="text-blue-600 hover:underline"
            >
                Back to Products
            </Link>

        </article>
    );
}