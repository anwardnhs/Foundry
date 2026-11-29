import { useState } from "react";
import LeadershipHero from "@/components/leadership/LeadershipHero";
import BoardGrid from "@/components/leadership/BoardGrid";
import FoundersNote from "@/components/leadership/FoundersNote";
import CabinetGrid from "@/components/leadership/CabinetGrid";
import LeadershipCTA from "@/components/leadership/LeadershipCTA";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "board", label: "Board of Directors" },
  { id: "executive", label: "Executive Management" },
];

export default function Leadership() {
  const [activeTab, setActiveTab] = useState("board");

  return (
    <main>
      <LeadershipHero />

      {/* ── Leadership Section Tabs ── */}
      <div className="bg-[#F6F9FC] border-b border-rule py-6">
        <div className="site-container flex justify-center">
          <div
            role="tablist"
            aria-label="Leadership sections"
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-rule p-1.5 shadow-sm"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "px-5 sm:px-7 py-2.5 rounded-full text-[13px] sm:text-[14px] font-semibold transition-all",
                    isActive
                      ? "bg-[#0A2540] text-white shadow-sm"
                      : "text-[#425466] hover:text-[#0A2540]",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {activeTab === "board" ? (
        <>
          <BoardGrid />
          <FoundersNote />
        </>
      ) : (
        <CabinetGrid />
      )}

      <LeadershipCTA />
    </main>
  );
}
