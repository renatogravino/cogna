import ProdutoForm from "@/components/shared/forms/produtoForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cadastra novo produto",
  description: "Novo produto",
  "robots": "no-index, no-follow",
};

export default function NovoProduto() {
  return (
    <div className="flex justify-center items-center min-h-[99vh]">
      <ProdutoForm />
    </div>
  );
}


