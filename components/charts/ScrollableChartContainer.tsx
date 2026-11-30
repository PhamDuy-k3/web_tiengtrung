"use client";

import React, { useEffect, useState } from "react";

interface ScrollableChartContainerProps {
  itemCount: number;
  heightClassName?: string;
  children: React.ReactNode;
}

function getVisibleColumnsForWidth(width: number): number {
  if (width < 640) return 3; // Mobile
  if (width < 1024) return 4; // Tablet
  return 8; // Web / Desktop
}

/**
 * Wraps Recharts containers so mobile shows 3 columns, tablet shows 4,
 * and desktop shows 8 per viewport width with horizontal scrolling for extra items.
 */
export const ScrollableChartContainer: React.FC<ScrollableChartContainerProps> = ({
  itemCount,
  heightClassName = "h-64",
  children,
}) => {
  const [visibleCount, setVisibleCount] = useState<number>(8);

  useEffect(() => {
    const update = () => setVisibleCount(getVisibleColumnsForWidth(window.innerWidth));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const widthPercent =
    itemCount > visibleCount ? `${((itemCount / visibleCount) * 100).toFixed(2)}%` : "100%";

  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className={heightClassName} style={{ width: widthPercent, minWidth: "100%" }}>
        {children}
      </div>
    </div>
  );
};
