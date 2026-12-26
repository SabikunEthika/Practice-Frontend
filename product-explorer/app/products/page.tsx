import { getProducts } from "../../services/productService";
import ProductList from "../../components/ProductList";

export default async function ProductsPage() {

    const products = await getProducts();

    return (
        <section>

            <h1 className="text-3xl font-bold mb-6">
                Products
            </h1>

            <ProductList products={products} />

        </section>
    );
}