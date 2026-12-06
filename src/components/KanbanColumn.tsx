"use client";

import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Pencil } from "lucide-react";
import { KeyboardEvent, useState } from "react";
import { ColumnAccent, KanbanColumnData } from "@/types/kanban";
import { AddCardForm } from "./AddCardForm";
import { KanbanCard } from "./KanbanCard";

interface KanbanColumnProps {
  column: KanbanColumnData;
  onRename: (columnId: string, title: string) => void;
  onAddCard: (
    columnId: string,
    title: string,
    details: string,
    assignee: string
  ) => void;
  onDeleteCard: (columnId: string, cardId: string) => void;
}

const ACCENT_STYLES: Record<
  ColumnAccent,
  { bar: string; dot: string; badge: string }
> = {
  indigo: {
    bar: "bg-indigo-600 dark:bg-indigo-500",
    dot: "bg-indigo-600 dark:bg-indigo-400",
    badge:
      "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300",
  },
  amber: {
    bar: "bg-amber-500 dark:bg-amber-400",
    dot: "bg-amber-500 dark:bg-amber-400",
    badge:
      "bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300",
  },
  cyan: {
    bar: "bg-cyan-600 dark:bg-cyan-400",
    dot: "bg-cyan-600 dark:bg-cyan-400",
    badge: "bg-cyan-50 text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300",
  },
  orange: {
    bar: "bg-orange-500 dark:bg-orange-400",
    dot: "bg-orange-500 dark:bg-orange-400",
    badge:
      "bg-orange-50 text-orange-700 dark:bg-orange-950/70 dark:text-orange-300",
  },
  emerald: {
    bar: "bg-emerald-600 dark:bg-emerald-400",
    dot: "bg-emerald-600 dark:bg-emerald-400",
    badge:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300",
  },
};

export function KanbanColumn({
  column,
  onRename,
  onAddCard,
  onDeleteCard,
}: KanbanColumnProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState(column.title);

  const { setNodeRef, isOver } = useDroppable({
    id: column.id,
  });

  const accent = ACCENT_STYLES[column.accent];

  function commitRename() {
    const trimmed = draftTitle.trim();
    if (trimmed && trimmed !== column.title) {
      onRename(column.id, trimmed);
    } else {
      setDraftTitle(column.title);
    }
    setIsEditing(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      commitRename();
    } else if (e.key === "Escape") {
      setDraftTitle(column.title);
      setIsEditing(false);
    }
  }

  return (
    <section
      data-testid={`kanban-column-${column.id}`}
      className={`flex min-h-[540px] flex-col overflow-hidden rounded-2xl border transition-colors ${
        isOver
          ? "border-indigo-400 bg-indigo-50/40 dark:border-indigo-500 dark:bg-indigo-950/20"
          : "border-slate-200/80 bg-slate-100/80 dark:border-slate-800 dark:bg-[#131A2A]"
      }`}
    >
      <div className={`h-1.5 w-full ${accent.bar}`} />

      <header className="flex items-center justify-between gap-2 px-3.5 pt-3 pb-2.5">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className={`h-2 w-2 shrink-0 rounded-full ${accent.dot}`} />
          {isEditing ? (
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              onBlur={commitRename}
              onKeyDown={handleKeyDown}
              aria-label={`Rename column ${column.title}`}
              autoFocus
              className="w-full rounded-md border border-indigo-400 bg-white px-2 py-0.5 text-sm font-semibold text-slate-900 focus:outline-none dark:border-indigo-500 dark:bg-slate-900 dark:text-slate-100"
            />
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraftTitle(column.title);
                setIsEditing(true);
              }}
              className="group/title flex min-w-0 items-center gap-1.5 truncate text-left text-sm font-semibold text-slate-800 transition hover:text-indigo-600 dark:text-slate-100 dark:hover:text-indigo-400"
              title="Click to rename column"
            >
              <span className="truncate">{column.title}</span>
              <Pencil className="h-3 w-3 shrink-0 opacity-0 transition group-hover/title:opacity-70" />
            </button>
          )}
        </div>

        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${accent.badge}`}
        >
          {column.cards.length}
        </span>
      </header>

      <div
        ref={setNodeRef}
        className="flex flex-1 flex-col gap-2.5 px-3 pb-3"
      >
        <SortableContext
          items={column.cards.map((c) => c.id)}
          strategy={verticalListSortingStrategy}
        >
          {column.cards.map((card) => (
            <KanbanCard
              key={card.id}
              card={card}
              onDelete={(cardId) => onDeleteCard(column.id, cardId)}
            />
          ))}
        </SortableContext>

        <div className="mt-auto pt-1">
          <AddCardForm columnId={column.id} onAdd={onAddCard} />
        </div>
      </div>
    </section>
  );
}
