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
import UserInterface from "@/lib/interfaces/user-interface";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  UserValidateFormData,
  UserValidateSchema,
} from "@/lib/validations/user-form-validation";
import createUser from "@/lib/data/create-user";
import { useEffect, useTransition } from "react";
import { isLogged } from "@/lib/shared/cookies-tools";
import updateUser from "@/lib/data/update-user";

interface PropsUserInterface {
  user?: UserInterface;
}

export default function UserForm(props: PropsUserInterface) {
  const router = useRouter();
  const id = props.user?.id || "";

  useEffect(() => {
    isLogged().then((logged) => {
      if (!logged) {
        router.push("/signin");
      }
    });
  }, [router]);

  const { password, confirmPassword, ...userZod } = props.user || {};

  const form = useForm<UserValidateFormData>({
    resolver: zodResolver(UserValidateSchema),
    defaultValues: userZod || {},
  });

  const [isSaving, startIsSaving] = useTransition();

  async function onSubmit(data: UserValidateFormData) {
    startIsSaving(async () => {
      try {
        if (id) {
          await updateUser(id, data);
        } else {
          await createUser(data);
        }
        router.replace("/listarusuarios");
      } catch (e) {
        console.error(e);
        alert("Erro ao salvar o usuário");
      }
    });
  }

  return (
    <div className="max-w-180 mx-4 md:mx-0 container mt-4">
      <Card>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="font-bold text-xl mx-auto">
              {props.user?.id ? "Alterar" : "Incluir novo"} usuário
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="name" className="font-bold mb-1">
                Nome:
              </Label>
              <Input type="hidden" id="id" {...form.register("id")} />

              <Input
                placeholder="email"
                id="email"
                type="email"
                {...form.register("email")}
                autoFocus
              />
              {form.formState.errors.email && (
                <p className="text-red-500 mt-1 text-sm">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="mt-4">
              <Label htmlFor="password" className="font-bold mb-1">
                Senha:
              </Label>
              <Input
                placeholder="Senha"
                id="password"
                {...form.register("password")}
                type="password"
              />
              {form.formState.errors.password && (
                <p className="text-red-500 mt-1 text-sm">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            <div className="mt-4">
              <Label htmlFor="confirmPassword" className="font-bold mb-1">
                Confirme a senha:
              </Label>
              <Input
                placeholder="Senha"
                id="confirmPassword"
                {...form.register("confirmPassword")}
                type="password"
              />
              {form.formState.errors.confirmPassword && (
                <p className="text-red-500 mt-1 text-sm">
                  {form.formState.errors.confirmPassword.message}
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
