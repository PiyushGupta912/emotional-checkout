"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { RECEIPT_STORAGE_KEY } from "@/lib/constants";
import type { ReceiptResult } from "@/lib/types";

type ReceiptStoreContextValue = {
  hydrated: boolean;
  result: ReceiptResult | null;
  setResult: (result: ReceiptResult | null) => void;
  clearResult: () => void;
};

const ReceiptStoreContext = createContext<ReceiptStoreContextValue | null>(null);

export function ReceiptStoreProvider({ children }: { children: React.ReactNode }) {
  const [result, setResult] = useState<ReceiptResult | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(RECEIPT_STORAGE_KEY);
      if (raw) {
        setResult(JSON.parse(raw) as ReceiptResult);
      }
    } catch {
      setResult(null);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    if (result) {
      window.sessionStorage.setItem(RECEIPT_STORAGE_KEY, JSON.stringify(result));
      return;
    }

    window.sessionStorage.removeItem(RECEIPT_STORAGE_KEY);
  }, [hydrated, result]);

  const value = useMemo<ReceiptStoreContextValue>(
    () => ({
      hydrated,
      result,
      setResult,
      clearResult: () => setResult(null),
    }),
    [hydrated, result],
  );

  return <ReceiptStoreContext.Provider value={value}>{children}</ReceiptStoreContext.Provider>;
}

export function useReceiptStore() {
  const context = useContext(ReceiptStoreContext);

  if (!context) {
    throw new Error("useReceiptStore must be used inside ReceiptStoreProvider.");
  }

  return context;
}


