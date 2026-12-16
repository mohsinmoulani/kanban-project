import { Suspense } from "react";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/AuthForm";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="min-h-screen animate-pulse bg-slate-50 dark:bg-[#0B0F19]" />}>
      <LoginContent />
    </Suspense>
  );
}

async function LoginContent() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/");

  return <AuthForm />;
}
