import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { AppProviders } from "@/components/providers/app-providers";
import { ReceiptExperience } from "@/components/sections/receipt-experience";
import { sampleReceipt } from "../fixtures/sample-receipt";

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}));

describe("ReceiptExperience", () => {
  it("expands the stored receipt into a full-page track list", async () => {
    window.sessionStorage.setItem("ec-receipt-result", JSON.stringify(sampleReceipt));

    render(
      <AppProviders>
        <ReceiptExperience />
      </AppProviders>,
    );

    expect(await screen.findByTestId("expanded-receipt")).toBeInTheDocument();
    expect(screen.getByText("Passionfruit")).toBeInTheDocument();
    expect(screen.getByText("Print another")).toBeInTheDocument();
  });
});
