import { Outlet, useLocation } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "./Sidebar";
import { TopNavbar } from "./TopNavbar";
import { useRecentlyViewedStore } from "@/store/recentlyViewedStore";
import { TOPIC_SLUG_TITLE_MAP } from "@/data/learningCategories";
import { AiBackground } from "@/components/shared/AiBackground";
import { FloatingKnowledgeNodes } from "@/components/shared/FloatingKnowledgeNodes";
import { AiOsLoadingScreen } from "@/components/shared/AiOsLoadingScreen";

export function AppLayout() {
  const location = useLocation();
  const [ready, setReady] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Initial mount readiness transition
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Track recently viewed topics when user navigates to /topics/:slug
  useEffect(() => {
    const pathname = location.pathname;
    if (pathname.startsWith("/topics/")) {
      const slug = pathname.replace("/topics/", "").split("/")[0];
      if (slug) {
        const title =
          TOPIC_SLUG_TITLE_MAP[slug] ||
          slug
            .split("-")
            .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
            .join(" ");
        useRecentlyViewedStore.getState().addRecentItem(slug, title);
      }
    }
    setMobileSidebarOpen(false);
  }, [location.pathname]);

  if (!ready) {
    return <AiOsLoadingScreen />;
  }

  return (
    <div className="relative flex h-screen overflow-hidden bg-[#030712] text-foreground font-sans">
      {/* Global Interactive Canvas & Animated Neural Background */}
      <AiBackground />

      {/* Edge Floating Holographic Knowledge Nodes */}
      <FloatingKnowledgeNodes />

      {/* Desktop VS Code AI OS Sidebar */}
      <div className="hidden lg:flex h-full flex-shrink-0 z-30">
        <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((c) => !c)} />
      </div>

      {/* Mobile Slide-Out Drawer Overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-md lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed left-0 top-0 z-50 h-full w-[280px] lg:hidden shadow-[4px_0_24px_rgba(0,0,0,0.8)]"
            >
              <Sidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content area */}
      <div className="relative flex flex-1 flex-col min-w-0 overflow-hidden z-20">
        <TopNavbar onMobileMenuToggle={() => setMobileSidebarOpen((o) => !o)} />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
