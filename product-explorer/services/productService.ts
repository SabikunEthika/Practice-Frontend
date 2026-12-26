import type { Product, ProductResponse } from "../types/product";

function getBaseUrl(): string {
    const url = process.env.PRODUCT_API_URL;

    if (!url) {
        throw new Error("API URL is missing");
    }

    return url;
}

export async function getProducts(): Promise<Product[]> {
    const response = await fetch(
        getBaseUrl() + "/products?limit=12",
        { cache: "no-store" }
    );

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    const data: ProductResponse = await response.json();

    return data.products;
}

export async function getProduct(id: number): Promise<Product | null> {
    const response = await fetch(
        getBaseUrl() + "/products/" + id,
        { cache: "no-store" }
    );

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error("Failed to fetch product");
    }

    return await response.json();
}