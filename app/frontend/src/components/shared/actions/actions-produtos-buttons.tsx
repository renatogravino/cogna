"use client";

import { Button } from "@/components/ui/button";
import deleteProduct from "@/lib/shared/actions/delete-product";
import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";

export default function ActionsProdutosButtons({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  async function handleDelete() {
    if (window.confirm("Tem certeza que deseja excluir este produto?")) {
      startTransition(async () => {
        try {
          await deleteProduct(id);
        } catch (error) {
          alert("Erro ao excluir o produto.");
          console.error(error);
        }
      });
    }
  }

  return (
    <div className="flex justify-end gap-2">
      <Link href={`/editarproduto/${id}`}>
        <Button variant="outline" size="icon" className="cursor-pointer">
          <Pencil className="size-4" />
        </Button>
      </Link>
      <Button
        variant="destructive"
        className="cursor-pointer"
        size="icon"
        onClick={handleDelete}
        disabled={isPending}
      >
        {isPending ? "..." : <Trash2 className="size-4" />}
      </Button>
    </div>
  );
}
