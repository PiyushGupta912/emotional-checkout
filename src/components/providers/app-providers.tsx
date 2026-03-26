"use client";

import { ReceiptStoreProvider } from "@/components/providers/receipt-store";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ReceiptStoreProvider>{children}</ReceiptStoreProvider>
    </ThemeProvider>
  );
}


