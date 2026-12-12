import { SignIn } from "@/components/auth/sign-in";

export default function LoginPage() {
  return (
    <main className="container mx-auto flex min-h-screen items-center justify-center p-4">
      <SignIn />
    </main>
  );
}