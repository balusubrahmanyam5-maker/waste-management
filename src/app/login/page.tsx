import Link from "next/link";
import { LoginForm } from "./_components/login-form";
import { EcoWiseLogo } from "@/components/icons";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
            <Link href="/" className="flex items-center gap-2 mb-4" prefetch={false}>
              <EcoWiseLogo className="h-12 w-12 text-primary" />
            </Link>
            <h1 className="text-3xl font-bold font-headline">Welcome to EcoWise</h1>
            <p className="text-muted-foreground">Sign in to manage and report waste.</p>
        </div>
        <LoginForm />
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link
            href="#"
            className="underline underline-offset-4 hover:text-primary"
            prefetch={false}
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
