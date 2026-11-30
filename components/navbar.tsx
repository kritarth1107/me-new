"use client";

import Link from "next/link";
import { Home } from "lucide-react";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";

export function Navbar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30">
      <Dock className="pointer-events-auto relative z-50">
        <Link href="/" aria-label="Home">
          <DockIcon label="Home">
            <Home className="size-4" />
          </DockIcon>
        </Link>
        <div
          role="separator"
          aria-orientation="vertical"
          className="m-auto h-2/3 w-px shrink-0 bg-border"
        />

        {Object.entries(DATA.contact.social).map(([name, social]) => {
          const IconComponent = social.icon;
          return (
            <Link
              key={name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
            >
              <DockIcon label={social.name}>
                <IconComponent className="size-4" />
              </DockIcon>
            </Link>
          );
        })}

        <div
          role="separator"
          aria-orientation="vertical"
          className="m-auto h-2/3 w-px shrink-0 bg-border"
        />

        <DockIcon label="Theme">
          <ModeToggle />
        </DockIcon>
      </Dock>
    </div>
  );
}
