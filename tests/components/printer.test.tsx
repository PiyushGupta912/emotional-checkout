import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { ReceiptPrinter } from "@/components/cashier/receipt-printer";

describe("ReceiptPrinter", () => {
  it("renders complete receipts as expandable", async () => {
    const onOpen = vi.fn();

    render(
      <ReceiptPrinter
        title="Low-stakes magic added"
        subtitle="Printer check"
        status="complete"
        lines={[{ label: "01. Song", value: "Artist" }]}
        onOpen={onOpen}
      />,
    );

    const button = screen.getByRole("button");
    const stateElement = screen.getByText("Tap receipt to expand.").closest("[data-state]");

    expect(stateElement).toHaveAttribute("data-state", "complete");

    await userEvent.click(button);
    expect(onOpen).toHaveBeenCalledTimes(1);
  });
});
