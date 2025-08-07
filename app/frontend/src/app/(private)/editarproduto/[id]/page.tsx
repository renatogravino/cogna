"use server";

import ProdutoForm from "@/components/shared/forms/produtoForm";
import ListOneProduct from "@/lib/data/list-one-product";
import ProductInterface from "@/lib/interfaces/product-interface";

export default async function EditarProduto({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const product: ProductInterface = await ListOneProduct(id);

  return (
    <div className="flex items-center justify-center  min-h-[99vh]">
      <ProdutoForm produto={product} />
    </div>
  );
}
