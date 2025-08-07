"use client";
import * as React from "react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { logoutUser } from "@/lib/shared/logged-menu";

export function LoggedMenu({
  userchangeLogged,
}: {
  userchangeLogged: (status: boolean) => void;
}) {
  function logout() {
    logoutUser();
    userchangeLogged(false);
  }

  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger className="text-black">
            Menu
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[95px] gap-4">
              <li>
                <NavigationMenuLink asChild>
                  <Link href="/">Home</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/listarprodutos">Produto</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/listarusuarios">Usuarios</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="/" onClick={logout}>
                    Sair (logout)
                  </Link>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
