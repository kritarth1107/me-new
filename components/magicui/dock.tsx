"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

export interface DockProps {
  className?: string;
  children: React.ReactNode;
  magnification?: number;
  distance?: number;
}

const DEFAULT_MAGNIFICATION = 56;
const DEFAULT_DISTANCE = 140;

const DockContext = React.createContext<{
  mouseX: MotionValue<number>;
  magnification: number;
  distance: number;
} | null>(null);

export function Dock({
  className,
  children,
  magnification = DEFAULT_MAGNIFICATION,
  distance = DEFAULT_DISTANCE,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <DockContext.Provider value={{ mouseX, magnification, distance }}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          "mx-auto flex h-14 w-fit items-end justify-center gap-2 overflow-visible rounded-full border bg-card/90 p-2 backdrop-blur-3xl shadow-[0_0_10px_3px] shadow-primary/5",
          className,
        )}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
}

export interface DockIconProps {
  className?: string;
  children?: React.ReactNode;
  label?: string;
}

export function DockIcon({ className, children, label }: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const context = React.useContext(DockContext);

  const fallbackMouseX = useMotionValue(Infinity);
  const mouseX = context?.mouseX ?? fallbackMouseX;
  const magnification = context?.magnification ?? DEFAULT_MAGNIFICATION;
  const distance = context?.distance ?? DEFAULT_DISTANCE;

  const distanceCalc = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [40, magnification, 40],
  );

  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      className={cn(
        "group/dock relative flex aspect-square shrink-0 cursor-pointer items-center justify-center rounded-3xl border border-border bg-background p-0 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground backdrop-blur-3xl",
        className,
      )}
    >
      {label && (
        <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-popover px-2 py-0.5 text-xs font-medium text-popover-foreground opacity-0 shadow-sm transition-all duration-150 group-hover/dock:-top-10 group-hover/dock:opacity-100">
          {label}
        </span>
      )}
      <div className="flex size-5 items-center justify-center">{children}</div>
    </motion.div>
  );
}
