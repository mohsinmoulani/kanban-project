import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { KanbanBoard } from "@/components/KanbanBoard";

describe("KanbanBoard", () => {
  beforeEach(() => {
    document.documentElement.classList.remove("dark");
  });

  it("renders five columns with initial dummy cards and assignees", () => {
    render(<KanbanBoard />);

    expect(screen.getByText("Cadence")).toBeInTheDocument();
    expect(screen.getByText("Backlog")).toBeInTheDocument();
    expect(screen.getByText("To Do")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("In Review")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();

    expect(
      screen.getByText("Define Q2 API rate limiting tiers")
    ).toBeInTheDocument();
    expect(screen.getAllByText("Maya Lin").length).toBeGreaterThan(0);
  });

  it("allows renaming a column inline", async () => {
    const user = userEvent.setup();
    render(<KanbanBoard />);

    await user.click(screen.getByRole("button", { name: /Backlog/i }));
    const input = screen.getByLabelText("Rename column Backlog");
    await user.clear(input);
    await user.type(input, "Intake{Enter}");

    expect(screen.getByText("Intake")).toBeInTheDocument();
    expect(screen.queryByText("Backlog")).not.toBeInTheDocument();
  });

  it("allows adding and deleting a card", async () => {
    const user = userEvent.setup();
    render(<KanbanBoard />);

    const backlog = screen.getByTestId("kanban-column-col-backlog");
    await user.click(within(backlog).getByRole("button", { name: /Add card/i }));

    await user.type(within(backlog).getByLabelText("Card title"), "New API spec");
    await user.type(
      within(backlog).getByLabelText("Card details"),
      "Document v2 endpoints"
    );
    await user.type(
      within(backlog).getByLabelText("Responsible person"),
      "Alex Rivera"
    );
    await user.click(within(backlog).getByRole("button", { name: /Save card/i }));

    expect(within(backlog).getByText("New API spec")).toBeInTheDocument();
    expect(within(backlog).getByText("Alex Rivera")).toBeInTheDocument();

    await user.click(
      within(backlog).getByRole("button", { name: "Delete New API spec" })
    );
    expect(within(backlog).queryByText("New API spec")).not.toBeInTheDocument();
  });

  it("toggles between day and night modes", async () => {
    const user = userEvent.setup();
    render(<KanbanBoard />);

    const toggle = screen.getByRole("button", { name: "Switch to night mode" });
    await user.click(toggle);

    expect(document.documentElement.classList.contains("dark")).toBe(true);
    expect(
      screen.getByRole("button", { name: "Switch to day mode" })
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: "Switch to day mode" })
    );
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});
