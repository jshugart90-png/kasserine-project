import { auth } from "@clerk/nextjs/server";
import { SignUp } from "@clerk/nextjs";
import { redirect } from "next/navigation";

export default async function SignUpPage() {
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
        <SignUp
          routing="path"
          path="/sign-up"
          signInUrl="/sign-in"
          forceRedirectUrl="/coach"
          fallbackRedirectUrl="/coach"
        />
      </div>
    </main>
  );
}
