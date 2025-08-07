import LoginForm from "@/components/shared/forms/loginForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login",
  "robots": "no-index, no-follow",
};

export default function Signin() {
  return (
    <div className="flex justify-center items-center min-h-[99vh]">
      <LoginForm />
    </div>
  );
}


