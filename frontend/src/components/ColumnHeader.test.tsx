import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ColumnHeader } from "./ColumnHeader";

describe("ColumnHeader", () => {
  it("commits rename on blur", async () => {
    const onRename = vi.fn();
    const user = userEvent.setup();

    render(
      <ColumnHeader columnId="col-1" title="Backlog" onRename={onRename} />,
    );

    const input = screen.getByTestId("column-title-col-1");
    await user.clear(input);
    await user.type(input, "Ideas");
    await user.tab();

    expect(onRename).toHaveBeenCalledWith("col-1", "Ideas");
  });
});
