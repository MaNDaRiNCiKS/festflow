import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { MobileHeader } from "./MobileHeader";
import { MobileTabBar } from "./MobileTabBar";
import { SearchDialog } from "./SearchDialog";
import { Footer } from "./Footer";

/** Sidebar + content on desktop; header + floating tab bar on phones. */
export function AppShell({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = () => setSearchOpen(true);

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[272px_minmax(0,1fr)]">
      <Sidebar onSearch={openSearch} />
      {/* Bottom padding keeps content clear of the floating tab bar. */}
      {/* overflow-x-clip: a safety net so one too-wide element can't make the whole page scroll sideways.
          Unlike overflow-hidden it keeps sticky headers working. */}
      <div className="flex min-h-dvh min-w-0 flex-col overflow-x-clip pb-[calc(5.5rem+env(safe-area-inset-bottom))] lg:pb-0">
        <MobileHeader onSearch={openSearch} />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
      <MobileTabBar />
      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
