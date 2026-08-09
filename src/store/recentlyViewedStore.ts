import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface RecentlyViewedItem {
  slug: string;
  title: string;
  visitedAt: number;
}

interface RecentlyViewedStore {
  recentItems: RecentlyViewedItem[];
  addRecentItem: (slug: string, title: string) => void;
  clearRecentItems: () => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set) => ({
      recentItems: [],
      addRecentItem: (slug, title) => {
        set((state) => {
          const filtered = state.recentItems.filter((i) => i.slug !== slug);
          const newItem: RecentlyViewedItem = {
            slug,
            title,
            visitedAt: Date.now(),
          };
          return {
            recentItems: [newItem, ...filtered].slice(0, 5), // Keep max 5 recent items
          };
        });
      },
      clearRecentItems: () => set({ recentItems: [] }),
    }),
    {
      name: "nexus-recently-viewed",
    }
  )
);
