import { createContext, useContext, useEffect, useState, type ReactElement, type ReactNode } from "react";
import { fetchJson, sendJson } from "../lib/apiClient.js";
import type { ShortlistDTO } from "../lib/shortlistTypes.js";

const EMPTY_SHORTLIST: ShortlistDTO = { items: [] };

interface ShortlistContextValue {
  shortlist: ShortlistDTO;
  isLoading: boolean;
  isInShortlist: (itemId: string) => boolean;
  toggleItem: (itemId: string) => Promise<void>;
}

const ShortlistContext = createContext<ShortlistContextValue | undefined>(undefined);

export function ShortlistProvider({ children }: { children: ReactNode }): ReactElement {
  const [shortlist, setShortlist] = useState<ShortlistDTO>(EMPTY_SHORTLIST);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    fetchJson<ShortlistDTO>("/api/shortlist")
      .then(setShortlist)
      .catch(() => setShortlist(EMPTY_SHORTLIST))
      .finally(() => setIsLoading(false));
  }, []);

  function isInShortlist(itemId: string): boolean {
    return shortlist.items.some((item) => item.itemId === itemId);
  }

  async function toggleItem(itemId: string): Promise<void> {
    const nextShortlist = isInShortlist(itemId)
      ? await sendJson<ShortlistDTO>("DELETE", `/api/shortlist/items/${itemId}`)
      : await sendJson<ShortlistDTO>("POST", "/api/shortlist/items", { itemId });
    setShortlist(nextShortlist);
  }

  return (
    <ShortlistContext.Provider value={{ shortlist, isLoading, isInShortlist, toggleItem }}>
      {children}
    </ShortlistContext.Provider>
  );
}

export function useShortlist(): ShortlistContextValue {
  const context = useContext(ShortlistContext);
  if (!context) {
    throw new Error("useShortlist must be used within a ShortlistProvider");
  }
  return context;
}
