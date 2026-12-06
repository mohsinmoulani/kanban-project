import { describe, expect, it } from "vitest";
import { INITIAL_BOARD } from "@/data/initialBoard";
import { boardReducer } from "@/lib/boardReducer";

describe("boardReducer", () => {
  it("renames a column and trims whitespace", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "RENAME_COLUMN",
      columnId: "col-backlog",
      title: "  Ideas  ",
    });

    expect(next.columns[0].title).toBe("Ideas");
  });

  it("ignores empty or whitespace-only column names", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "RENAME_COLUMN",
      columnId: "col-backlog",
      title: "   ",
    });

    expect(next.columns[0].title).toBe("Backlog");
  });

  it("adds a card with title, details, and assignee", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "ADD_CARD",
      columnId: "col-todo",
      title: "Set up CI pipeline",
      details: "Run lint and unit tests on pull requests.",
      assignee: "Maya Lin",
    });

    const todoCol = next.columns.find((c) => c.id === "col-todo")!;
    expect(todoCol.cards).toHaveLength(3);
    expect(todoCol.cards[2]).toMatchObject({
      title: "Set up CI pipeline",
      details: "Run lint and unit tests on pull requests.",
      assignee: "Maya Lin",
    });
  });

  it("ignores ADD_CARD when title or assignee is blank", () => {
    const noTitle = boardReducer(INITIAL_BOARD, {
      type: "ADD_CARD",
      columnId: "col-todo",
      title: "   ",
      details: "Details",
      assignee: "Maya Lin",
    });
    const noAssignee = boardReducer(INITIAL_BOARD, {
      type: "ADD_CARD",
      columnId: "col-todo",
      title: "Valid title",
      details: "Details",
      assignee: "  ",
    });

    expect(noTitle).toEqual(INITIAL_BOARD);
    expect(noAssignee).toEqual(INITIAL_BOARD);
  });

  it("deletes a card from the specified column", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "DELETE_CARD",
      columnId: "col-backlog",
      cardId: "card-1",
    });

    expect(next.columns[0].cards.map((c) => c.id)).toEqual(["card-2"]);
  });

  it("reorders cards within the same column", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "MOVE_CARD",
      activeId: "card-1",
      overId: "card-2",
    });

    expect(next.columns[0].cards.map((c) => c.id)).toEqual([
      "card-2",
      "card-1",
    ]);
  });

  it("moves a card across columns onto another card", () => {
    const next = boardReducer(INITIAL_BOARD, {
      type: "MOVE_CARD",
      activeId: "card-1",
      overId: "card-3",
    });

    expect(next.columns[0].cards.map((c) => c.id)).toEqual(["card-2"]);
    expect(next.columns[1].cards.map((c) => c.id)).toEqual([
      "card-1",
      "card-3",
      "card-4",
    ]);
  });

  it("moves a card into an empty column", () => {
    const emptied = boardReducer(INITIAL_BOARD, {
      type: "DELETE_CARD",
      columnId: "col-in-review",
      cardId: "card-7",
    });

    const next = boardReducer(emptied, {
      type: "MOVE_CARD",
      activeId: "card-1",
      overId: "col-in-review",
    });

    expect(next.columns[0].cards.map((c) => c.id)).toEqual(["card-2"]);
    expect(next.columns[3].cards.map((c) => c.id)).toEqual(["card-1"]);
  });
});
