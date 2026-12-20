"use client";

import { Phone } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { CONTACT } from "@/lib/site";
import { cn } from "@/lib/utils";

const channels = [
  {
    label: "Nhắn tin qua Zalo",
    href: CONTACT.zaloUrl,
    color: "bg-zalo",
    icon: <span className="rounded-full bg-white px-1 py-1.5 text-[13px] font-bold leading-none tracking-tight text-zalo">Zalo</span>,
  },
  {
    label: "Nhắn tin qua Messenger",
    href: CONTACT.messengerUrl,
    color: "bg-messenger",
    icon: <span className="messenger-mark size-7 bg-white" />,
  },
  {
    label: `Gọi ${CONTACT.hotline}`,
    href: `tel:${CONTACT.hotline.replace(/\s/g, "")}`,
    color: "bg-mint-strong",
    icon: <Phone className="size-5 fill-current" />,
  },
];

export function ContactLinks() {
  return (
    <nav aria-label="Liên hệ Fintra" className="fixed right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex gap-2 sm:right-6 sm:bottom-6 sm:flex-col sm:gap-3 print:hidden">
      {channels.map(({ label, href, color, icon }) => (
        <Tooltip key={href}>
          <TooltipTrigger
            delay={150}
            render={
              <a
                href={href}
                aria-label={label}
                target={href.startsWith("https:") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={cn(
                  "contact-pulse relative isolate grid size-11 place-items-center rounded-full text-white shadow-lg ring-2 ring-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600 motion-safe:transition-transform motion-safe:hover:scale-110 sm:size-12",
                  color,
                )}
              />
            }
          >
            <span aria-hidden className="grid place-items-center">{icon}</span>
          </TooltipTrigger>
          <TooltipContent side="left">{label}</TooltipContent>
        </Tooltip>
      ))}
    </nav>
  );
}
