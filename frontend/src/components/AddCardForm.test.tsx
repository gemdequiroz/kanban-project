import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AddCardForm } from "./AddCardForm";

describe("AddCardForm", () => {
  it("submits title and details", async () => {
    const onAdd = vi.fn();
    const user = userEvent.setup();

    render(<AddCardForm columnId="col-1" onAdd={onAdd} />);
    await user.click(screen.getByTestId("add-card-toggle-col-1"));
    await user.type(screen.getByTestId("add-card-title-col-1"), "New title");
    await user.type(
      screen.getByTestId("add-card-details-col-1"),
      "New details",
    );
    await user.click(screen.getByTestId("add-card-submit-col-1"));

    expect(onAdd).toHaveBeenCalledWith("col-1", "New title", "New details");
  });
});
