import { Metadata } from "next";
import ProductCard from "@/components/shared/productCard";
import ListAllProducts from "@/lib/data/list-all-products";
import ProductInterface from "@/lib/interfaces/product-interface";

export const metadata: Metadata = {
  title: "Lista de produtos",
  description: "Todos os produtos listados",
  "robots": "index, follow",
};

export default async function Dashboard() {
  const products: ProductInterface[] = await ListAllProducts();

  return (
    <div className="container px-2 md:px-0 mt-4 mx-auto">
      <div className="font-bold text-[2rem] text-center mb-2">Produtos</div>
      <div className=" flex flex-row gap-4 flex-wrap space-between justify-center">

        {products.map((product: any) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            description={product.description}
            price={product.price}
            quantity={product.quantity}
            image={product.image}
          />
        ))}

      </div>
    </div>
  );
}
