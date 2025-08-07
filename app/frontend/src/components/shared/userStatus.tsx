"use client";
import { Button } from "@/components/ui/button";
import { LoggedMenu } from "./logged-menu";
import Link from "next/link";
import { useEffect, useState } from "react";
import { isLogged } from "@/lib/shared/cookies-tools";
import { boolean } from "zod";

export default function UserStatus() {
  const [logged, setLogged] = useState(false);

  function userchangeLogged(status: boolean) {
    console.log("chamou userchangeLogged");
    setLogged(status);
  }

  useEffect(() => {
    isLogged().then(setLogged);
  });

  return (
    <div className="flex flex-row gap-2 justify-center items-center">
      {logged ? (
        <>
          <LoggedMenu userchangeLogged={userchangeLogged} />
        </>
      ) : (
        <Button
          variant="default"
          asChild
          className="bg-blue-800 hover:bg-blue-900 cursor-pointer"
        >
          <Link href="/signin">Login</Link>
        </Button>
      )}
    </div>
  );
}
