import { BoardState } from "@/types/kanban";

export const INITIAL_BOARD: BoardState = {
  columns: [
    {
      id: "col-backlog",
      title: "Backlog",
      accent: "indigo",
      cards: [
        {
          id: "card-1",
          title: "Define Q2 API rate limiting tiers",
          details:
            "Draft burst and sustained request quotas for standard and enterprise workspaces.",
          assignee: "Maya Lin",
        },
        {
          id: "card-2",
          title: "Audit mobile breakpoint spacing",
          details:
            "Review padding and touch targets across 375px and 768px viewports.",
          assignee: "Liam Patel",
        },
      ],
    },
    {
      id: "col-todo",
      title: "To Do",
      accent: "amber",
      cards: [
        {
          id: "card-3",
          title: "Implement webhook signature check",
          details:
            "Verify HMAC-SHA256 headers on incoming billing event payloads.",
          assignee: "Elena Rostova",
        },
        {
          id: "card-4",
          title: "Refresh onboarding empty states",
          details:
            "Update copy and illustration alignment for first-time workspace setup.",
          assignee: "Noah Kim",
        },
      ],
    },
    {
      id: "col-in-progress",
      title: "In Progress",
      accent: "cyan",
      cards: [
        {
          id: "card-5",
          title: "Build real-time usage chart",
          details:
            "Render 30-day rolling compute metrics with responsive SVG tooltips.",
          assignee: "Marcus Vance",
        },
        {
          id: "card-6",
          title: "Optimize database connection pool",
          details:
            "Tune idle timeout and max connections for peak traffic windows.",
          assignee: "Maya Lin",
        },
      ],
    },
    {
      id: "col-in-review",
      title: "In Review",
      accent: "orange",
      cards: [
        {
          id: "card-7",
          title: "Add keyboard navigation to modal",
          details:
            "Ensure focus trap and Escape key dismissal meet accessibility checks.",
          assignee: "Liam Patel",
        },
      ],
    },
    {
      id: "col-done",
      title: "Done",
      accent: "emerald",
      cards: [
        {
          id: "card-8",
          title: "Ship automated release notes",
          details:
            "Generate changelog summaries from merged pull request titles.",
          assignee: "Elena Rostova",
        },
        {
          id: "card-9",
          title: "Configure staging TLS certificates",
          details:
            "Enable automatic renewal for all preview subdomains.",
          assignee: "Noah Kim",
        },
      ],
    },
  ],
};
