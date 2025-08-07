"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ProductInterface from "@/lib/interfaces/product-interface";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ProductValidateFormData,
  productValidateSchema,
} from "@/lib/validations/product-form-validation";
import createProduct from "@/lib/data/create-product";
import { useEffect, useTransition } from "react";
import { isLogged } from "@/lib/shared/cookies-tools";
import updateProduct from "@/lib/data/update-product";

interface PropsProdutoInterface {
  produto?: ProductInterface;
}

export default function ProdutoForm(props: PropsProdutoInterface) {
  const router = useRouter();
  const id = props.produto?.id || "";

  useEffect(() => {
    isLogged().then((logged) => {
      if (!logged) {
        router.push("/signin");
      }
    });
  }, [router]);

  const form = useForm<ProductValidateFormData>({
    resolver: zodResolver(productValidateSchema),
    defaultValues: props.produto || {},
  });

  const [isSaving, startIsSaving] = useTransition();

  async function onSubmit(data: ProductValidateFormData) {
    startIsSaving(async () => {
      try {
        if (id) {
          await updateProduct(id, data);
        } else {
          await createProduct(data);
        }
        router.replace("/listarprodutos");
      } catch (e) {
        console.error(e);
        alert("Erro ao salvar o produto");
      }
    });
  }

  return (
    <div className="max-w-180 mx-4 md:mx-0 container mt-4">
      <Card>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="font-bold text-xl mx-auto">
              {props.produto?.id ? "Alterar" : "Incluir novo"} produto
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="name" className="font-bold mb-1">
                Nome:
              </Label>
              <Input
                type="hidden"
                id="id"
                {...form.register("id")}
              />

              <Input
                placeholder="Nome"
                id="name"
                type="text"
                {...form.register("name")}
                autoFocus
              />
              {form.formState.errors.name && (
                <p className="text-red-500 mt-1 text-sm">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>

            <div className="flex flex-row mt-4 gap-4">
              <div className="w-full">
                <Label htmlFor="price" className="font-bold mb-1">
                  Preço: (padrão americano)
                </Label>
                <Input
                  placeholder="Preço"
                  id="price"
                  {...form.register("price", { valueAsNumber: true })}
                  type="text"
                />
                {form.formState.errors.price && (
                  <p className="text-red-500 mt-1 text-sm">
                    {form.formState.errors.price.message}
                  </p>
                )}
              </div>

              <div className="w-full">
                <Label htmlFor="quantity" className="font-bold mb-1">
                  Quantidade:
                </Label>
                <Input
                  placeholder="Quantidade"
                  id="quantity"
                  {...form.register("quantity", { valueAsNumber: true })}
                  type="text"
                />
                {form.formState.errors.quantity && (
                  <p className="text-red-500 mt-1 text-sm">
                    {form.formState.errors.quantity.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-4">
              <Label htmlFor="image" className="font-bold mb-1">
                Imagem:
              </Label>
              <Input
                placeholder="URL da imagem"
                id="image"
                {...form.register("image")}
                type="url"
              />
              {form.formState.errors.image && (
                <p className="text-red-500 mt-1 text-sm">
                  {form.formState.errors.image.message}
                </p>
              )}
            </div>

            <div className="mt-4">
              <Label htmlFor="description" className="font-bold mb-1">
                Descrição:
              </Label>
              <Textarea
                id="description"
                {...form.register("description")}
                className="resize-none"
              ></Textarea>
              {form.formState.errors.description && (
                <p className="text-red-500 mt-1 text-sm">
                  {form.formState.errors.description.message}
                </p>
              )}
            </div>
          </CardContent>
          <CardFooter>
            <div className="flex flex-row justify-between w-full mt-4">
              <Button
                type="button"
                onClick={router.back}
                className="bg-gray-300 text-black hover:bg-gray-400 cursor-pointer"
              >
                Cancelar
              </Button>
              <Button
                className="bg-blue-700 hover:bg-blue-800 cursor-pointer"
                disabled={isSaving}
              >
                {isSaving ? "Salvando..." : "Salvar"}
              </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
