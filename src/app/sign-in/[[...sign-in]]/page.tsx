import { auth } from "@clerk/nextjs/server";
import { SignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";

export default async function SignInPage() {
  const { userId } = await auth();
  if (userId) {
    redirect("/coach");
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ink px-6 py-16">
      <p className="mb-8 font-mono text-xs tracking-[0.22em] text-brass uppercase">
        The Kasserine Project
      </p>
      <div className="flex w-full max-w-md justify-center">
        <SignIn
          routing="path"
          path="/sign-in"
          signUpUrl="/sign-up"
          forceRedirectUrl="/coach"
          fallbackRedirectUrl="/coach"
        />
      </div>
    </main>
  );
}
