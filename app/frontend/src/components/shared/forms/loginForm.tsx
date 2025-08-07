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
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  SigninValidateFormData,
  signinValidateSchema,
} from "@/lib/validations/signin-form-validation";
import { useTransition } from "react";

export default function LoginForm() {
  const router = useRouter();

  const form = useForm<SigninValidateFormData>({
    resolver: zodResolver(signinValidateSchema),
  });

  const [isSaving, startIsSaving] = useTransition();

  async function onSubmit(data: SigninValidateFormData) {
    if (window) {
      const url = `${window.location.origin}/api/signin`;
    }

    startIsSaving(async () => {
      try {
        let retorno;
        let resp = await fetch("http://localhost:3000/api/signin", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
          next: {
            revalidate: 0,
          },
        });

        if (resp.ok) {
          retorno = await resp.json();
          if (retorno.success) {
            // alert("Sucesso ao logar");
            router.push("/");
          } else {
            alert(retorno?.data?.message);
          }
        } else {
          alert(`Erro: ${resp.status} na resposta`);
        }
      } catch (error) {
        alert("Erro de CORS ou servidor fora do ar");
      }
    });
  }

  return (
    <div className="max-w-180 mx-4 md:mx-0 container mt-4">
      <Card>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle className="font-bold text-xl mx-auto">Login</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="email" className="font-bold mb-1">
                Email:
              </Label>
              <Input
                placeholder="Email"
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
                {isSaving ? "Aguarde..." : "Logar"}
              </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
