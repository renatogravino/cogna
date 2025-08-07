"use client";

import { Button } from "@/components/ui/button";
import deleteUser from "@/lib/shared/actions/delete-user";
import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";

export default function ActionsUsersButtons({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  async function handleDelete() {
    if (window.confirm("Tem certeza que deseja excluir este usuário?")) {
      startTransition(async () => {
        try {
          await deleteUser(id);
        } catch (error) {
          alert("Erro ao excluir usuário.");
          console.error(error);
        }
      });
    }
  }

  return (
    <div className="flex justify-end gap-2">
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
