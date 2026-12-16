"use client";

import {
  closestCorners,
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Layers } from "lucide-react";
import { useEffect, useReducer, useState } from "react";
import { INITIAL_BOARD } from "@/data/initialBoard";
import { boardReducer, findColumnByItemId } from "@/lib/boardReducer";
import { KanbanCardItem } from "@/types/kanban";
import { KanbanCard } from "./KanbanCard";
import { KanbanColumn } from "./KanbanColumn";
import { ThemeToggle } from "./ThemeToggle";
import { BoardState } from "@/types/kanban";
import { createClient } from "@/lib/supabase/client";

export function KanbanBoard({ initialBoard = INITIAL_BOARD, userEmail = "", userId = "" }: { initialBoard?: BoardState; userEmail?: string; userId?: string }) {
  const [board, dispatch] = useReducer(boardReducer, initialBoard);
  const [activeCard, setActiveCard] = useState<KanbanCardItem | null>(null);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    const timeout = window.setTimeout(async () => {
      const { error } = await supabase.from("user_boards").upsert(
        { user_id: userId, board, updated_at: new Date().toISOString() },
        { onConflict: "user_id" }
      );
      setSaveError(
        error
          ? `Could not save your board: ${error.message}${error.code ? ` (${error.code})` : ""}`
          : ""
      );
    }, 250);
    return () => window.clearTimeout(timeout);
  }, [board, userId]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  function handleDragStart(event: DragStartEvent) {
    const id = String(event.active.id);
    const col = findColumnByItemId(board, id);
    const card = col?.cards.find((c) => c.id === id) ?? null;
    setActiveCard(card);
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event;
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const activeCol = findColumnByItemId(board, activeId);
    const overCol = findColumnByItemId(board, overId);
    if (!activeCol || !overCol || activeCol.id === overCol.id) return;

    dispatch({ type: "MOVE_CARD", activeId, overId });
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveCard(null);
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);
    if (activeId !== overId) {
      dispatch({ type: "MOVE_CARD", activeId, overId });
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800 dark:bg-[#0B0F19]/85">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-orange-500 text-white shadow-sm">
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                Cadence
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Product Delivery Board
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {userEmail && <span className="hidden text-xs text-slate-500 sm:inline">{userEmail}</span>}
            <ThemeToggle />
            <button
              type="button"
              onClick={async () => {
                await createClient().auth.signOut();
                window.location.assign("/login");
              }}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-6 sm:px-6">
        {saveError && <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-300">{saveError}</p>}
        <DndContext
          id="cadence-dnd-context"
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {board.columns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                onRename={(columnId, title) =>
                  dispatch({ type: "RENAME_COLUMN", columnId, title })
                }
                onAddCard={(columnId, title, details, assignee) =>
                  dispatch({
                    type: "ADD_CARD",
                    columnId,
                    title,
                    details,
                    assignee,
                  })
                }
                onDeleteCard={(columnId, cardId) =>
                  dispatch({ type: "DELETE_CARD", columnId, cardId })
                }
              />
            ))}
          </div>

          <DragOverlay>
            {activeCard ? (
              <KanbanCard
                card={activeCard}
                onDelete={() => {}}
                isOverlay
              />
            ) : null}
          </DragOverlay>
        </DndContext>
      </main>
    </div>
  );
}
