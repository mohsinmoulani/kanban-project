import { KanbanBoard } from "@/components/KanbanBoard";
import { redirect } from "next/navigation";
import { INITIAL_BOARD } from "@/data/initialBoard";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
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
