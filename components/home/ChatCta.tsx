import Image from "next/image";
import { IconCalendarEvent } from "@tabler/icons-react";

import { buttonVariants } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The single call to action on the site.
 *
 * One CTA intent, one label, used here and in the nav-adjacent places so the
 * page never offers two buttons that mean the same thing.
 */
export function ChatCta() {
  return (
    <div className="flex flex-col items-start gap-5">
      <p className="text-ink-2 max-w-[46ch]">
        Still reading? That is usually a good sign. Book a short call, or just
        send an email.
      </p>

      <a
        href={site.calUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: "primary" }), "gap-3 pl-3")}
      >
        <span className="relative size-6 overflow-hidden rounded-full">
          <Image
            src="/profile.png"
            alt=""
            fill
            sizes="24px"
            className="object-cover object-top"
          />
        </span>
        <span>Book a 15-min chat</span>
        <IconCalendarEvent size={16} stroke={1.5} aria-hidden="true" />
      </a>

      <p className="text-micro text-ink-3">
        15 min / no pitch / students, hiring, and collabs all welcome
      </p>
    </div>
  );
}
