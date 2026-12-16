import { Suspense } from "react";
import { KanbanBoard } from "@/components/KanbanBoard";
import { redirect } from "next/navigation";
import { INITIAL_BOARD } from "@/data/initialBoard";
import { createClient } from "@/lib/supabase/server";

export const instant = false;

export default function Home() {
  return (
    <Suspense fallback={<main className="min-h-screen animate-pulse bg-slate-50 dark:bg-[#0B0F19]" />}>
      <AuthenticatedBoard />
    </Suspense>
  );
}

async function AuthenticatedBoard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data } = await supabase
    .from("user_boards")
    .select("board")
    .eq("user_id", user.id)
    .maybeSingle();

  const board = data?.board && Array.isArray(data.board.columns)
    ? data.board
    : INITIAL_BOARD;

  return <KanbanBoard initialBoard={board} userEmail={user.email ?? ""} userId={user.id} />;
}
