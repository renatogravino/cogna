import UserForm from "@/components/shared/forms/usuarioForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cadastra novo usuário",
  description: "Novo usuário",
  robots: "no-index, no-follow",
};

export default function NovoProduto() {
  return (
    <div className="flex justify-center items-center min-h-[99vh]">
      <UserForm />
    </div>
  );
}
