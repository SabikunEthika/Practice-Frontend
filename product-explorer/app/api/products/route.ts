import { getProducts } from "../../../services/productService";

export async function GET() {
    try {
        const products = await getProducts();

        return Response.json(products);

    } catch {
        return Response.json(
            { message: "Failed to fetch products" },
            { status: 500 }
        );
    }
}