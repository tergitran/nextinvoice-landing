"use client";

import { Tooltip as Primitive } from "@base-ui/react/tooltip";

export const Tooltip = Primitive.Root;
export const TooltipTrigger = Primitive.Trigger;

export function TooltipContent({ children, side = "top" }: {
  children: React.ReactNode;
  side?: Primitive.Positioner.Props["side"];
}) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner side={side} sideOffset={10}>
        <Primitive.Popup className="rounded-lg bg-navy px-3 py-2 text-sm font-medium text-white shadow-md print:hidden">
          {children}
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  );
}
