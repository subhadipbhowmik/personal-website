import Link from "next/link";
import { cn } from "@/lib/utils";

/*
  From Uiverse.io by rahulgarg99 - https://uiverse.io/rahulgarg99/tame-dingo-64
  MIT License, Copyright (c) Creatlydev (Samir Yangua Ruiz), rahulgarg99 (Rahul Garg)
*/

interface ActionButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "dark" | "violet" | "light";
  size?: "sm" | "md";
  external?: boolean;
  className?: string;
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 14 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      width={9}
      aria-hidden="true"
      className={cn("tame-dingo-btn__icon-svg", className)}
    >
      <path
        d="M13.376 11.552l-.264-10.44-10.44-.24.024 2.28 6.96-.048L.2 12.56l1.488 1.488 9.432-9.432-.048 6.912 2.304.024z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ActionButton({
  href,
  children,
  variant = "dark",
  size = "md",
  external = false,
  className,
}: ActionButtonProps) {
  const variantClass =
    variant === "violet"
      ? "tame-dingo-btn--violet"
      : variant === "light"
        ? "tame-dingo-btn--light"
        : "";

  const sizeClass = size === "sm" ? "tame-dingo-btn--sm" : "";

  const content = (
    <>
      <span className="tame-dingo-btn__icon-wrapper">
        <ArrowIcon />
        <ArrowIcon className="tame-dingo-btn__icon-svg--copy" />
      </span>
      <span>{children}</span>
    </>
  );

  const classes = cn("tame-dingo-btn", variantClass, sizeClass, className);

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
