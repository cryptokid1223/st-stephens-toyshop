"use client";

import { useEffect, useState } from "react";
import type { Toy } from "@/lib/mockData";

const STORAGE_KEY = "toyshop_cart";

function readCartFromStorage(): Toy[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Toy[];
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

function writeCartToStorage(items: Toy[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore write errors
  }
}

export function useCart() {
  const [items, setItems] = useState<Toy[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setItems(readCartFromStorage());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeCartToStorage(items);
  }, [items, hydrated]);

  const addItem = (toy: Toy) => {
    setItems((current) => {
      if (current.some((item) => item.id === toy.id)) {
        return current;
      }
      return [...current, toy];
    });
  };

  const removeItem = (toyId: string) => {
    setItems((current) => current.filter((item) => item.id !== toyId));
  };

  const clearCart = () => {
    setItems([]);
  };

  const isInCart = (toyId: string) => {
    return items.some((item) => item.id === toyId);
  };

  const itemCount = items.length;

  return {
    items,
    addItem,
    removeItem,
    clearCart,
    isInCart,
    itemCount,
    hydrated,
  };
}

