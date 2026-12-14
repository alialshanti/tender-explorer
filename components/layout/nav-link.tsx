"use client";

import type { ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type NavLinkProps = ComponentProps<typeof Link> & { href: string };

export function NavLink({ href, className, ...props }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={cn(
        "border-b-2 pb-1 text-sm transition-colors",
        isActive
          ? "border-highlight text-primary-foreground"
          : "border-transparent text-primary-foreground/70 hover:text-primary-foreground",
        className,
      )}
      {...props}
    />
  );
}