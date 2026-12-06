"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Trash2 } from "lucide-react";
import { KanbanCardItem } from "@/types/kanban";

interface KanbanCardProps {
  card: KanbanCardItem;
  onDelete: (cardId: string) => void;
  isOverlay?: boolean;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function KanbanCard({
  card,
  onDelete,
  isOverlay = false,
}: KanbanCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: card.id,
    disabled: isOverlay,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      data-testid={`kanban-card-${card.id}`}
      className={`group relative rounded-xl border bg-white p-3.5 shadow-xs transition-all dark:bg-[#1B2438] ${
        isDragging
          ? "opacity-40 border-indigo-400 dark:border-indigo-500"
          : "border-slate-200/90 hover:border-indigo-300 hover:shadow-md dark:border-slate-700/80 dark:hover:border-indigo-500/70"
      } ${
        isOverlay
          ? "rotate-1 scale-[1.02] border-indigo-500 shadow-xl ring-2 ring-indigo-500/20 dark:border-indigo-400"
          : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          aria-label={`Drag ${card.title}`}
          {...attributes}
          {...listeners}
          className="mt-0.5 shrink-0 cursor-grab rounded p-0.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 active:cursor-grabbing dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-300"
        >
          <GripVertical className="h-4 w-4" />
        </button>

        <h3 className="flex-1 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
          {card.title}
        </h3>

        <button
          type="button"
          onClick={() => onDelete(card.id)}
          aria-label={`Delete ${card.title}`}
          className="shrink-0 rounded-md p-1 text-slate-400 opacity-0 transition hover:bg-rose-50 hover:text-rose-600 focus:opacity-100 group-hover:opacity-100 dark:text-slate-500 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {card.details && (
        <p className="mt-2 pl-6 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {card.details}
        </p>
      )}

      <div className="mt-3 flex items-center gap-2 pl-6">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold tracking-wide text-white dark:bg-indigo-500">
          {getInitials(card.assignee)}
        </span>
        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
          {card.assignee}
        </span>
      </div>
    </article>
  );
}
