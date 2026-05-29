import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DndContext } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { KanbanCard } from "./KanbanCard";

function renderCard() {
  return render(
    <DndContext>
      <SortableContext items={["card-1"]}>
        <KanbanCard
          card={{
            id: "card-1",
            title: "Test card",
            details: "Test details",
          }}
          onDelete={vi.fn()}
        />
      </SortableContext>
    </DndContext>,
  );
}

describe("KanbanCard", () => {
  it("renders title and details", () => {
    renderCard();
    expect(screen.getByText("Test card")).toBeInTheDocument();
    expect(screen.getByText("Test details")).toBeInTheDocument();
  });

  it("calls onDelete when delete is clicked", async () => {
    const onDelete = vi.fn();
    const user = userEvent.setup();

    render(
      <DndContext>
        <SortableContext items={["card-1"]}>
          <KanbanCard
            card={{
              id: "card-1",
              title: "Test card",
              details: "Test details",
            }}
            onDelete={onDelete}
          />
        </SortableContext>
      </DndContext>,
    );

    await user.click(screen.getByTestId("delete-card-card-1"));
    expect(onDelete).toHaveBeenCalledWith("card-1");
  });
});
