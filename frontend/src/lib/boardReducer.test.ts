import { describe, expect, it, vi } from "vitest";
import { dummyBoard } from "@/data/dummyBoard";
import { boardReducer } from "./boardReducer";
import type { BoardState } from "./boardTypes";

describe("boardReducer", () => {
  it("renames a column", () => {
    const next = boardReducer(dummyBoard, {
      type: "RENAME_COLUMN",
      columnId: "col-1",
      title: "Ideas",
    });
    expect(next.columns.find((c) => c.id === "col-1")?.title).toBe("Ideas");
    expect(next).not.toBe(dummyBoard);
    expect(dummyBoard.columns[0].title).toBe("Backlog");
  });

  it("adds a card to a column", () => {
    vi.stubGlobal("crypto", {
      randomUUID: () => "new-card-id",
    });

    const next = boardReducer(dummyBoard, {
      type: "ADD_CARD",
      columnId: "col-4",
      title: "New task",
      details: "Some details",
    });

    expect(next.cards["new-card-id"]).toEqual({
      id: "new-card-id",
      title: "New task",
      details: "Some details",
    });
    expect(next.columns.find((c) => c.id === "col-4")?.cardIds).toContain(
      "new-card-id",
    );

    vi.unstubAllGlobals();
  });

  it("deletes a card", () => {
    const next = boardReducer(dummyBoard, {
      type: "DELETE_CARD",
      cardId: "card-1",
    });
    expect(next.cards["card-1"]).toBeUndefined();
    expect(
      next.columns.every((col) => !col.cardIds.includes("card-1")),
    ).toBe(true);
  });

  it("ignores delete for missing card", () => {
    const next = boardReducer(dummyBoard, {
      type: "DELETE_CARD",
      cardId: "missing",
    });
    expect(next).toEqual(dummyBoard);
  });

  it("moves a card within the same column", () => {
    const state: BoardState = {
      columns: [{ id: "col-1", title: "A", cardIds: ["a", "b", "c"] }],
      cards: {
        a: { id: "a", title: "A", details: "" },
        b: { id: "b", title: "B", details: "" },
        c: { id: "c", title: "C", details: "" },
      },
    };

    const next = boardReducer(state, {
      type: "MOVE_CARD",
      cardId: "b",
      fromColumnId: "col-1",
      toColumnId: "col-1",
      toIndex: 2,
    });

    expect(next.columns[0].cardIds).toEqual(["a", "c", "b"]);
  });

  it("moves a card across columns", () => {
    const next = boardReducer(dummyBoard, {
      type: "MOVE_CARD",
      cardId: "card-1",
      fromColumnId: "col-1",
      toColumnId: "col-4",
      toIndex: 0,
    });

    expect(next.columns.find((c) => c.id === "col-1")?.cardIds).not.toContain(
      "card-1",
    );
    expect(next.columns.find((c) => c.id === "col-4")?.cardIds[0]).toBe(
      "card-1",
    );
  });
});
