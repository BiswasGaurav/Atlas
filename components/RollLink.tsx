import Link from "next/link";
import type { ReactNode } from "react";

/** Link whose text rolls up to a copy of itself on hover. */
export default function RollLink({
  href, children, external = false, className = "", icon,
}: { href: string; children: string; external?: boolean; className?: string; icon?: ReactNode }) {
  const inner = (
    <>
      {icon && <span className="roll-icon">{icon}</span>}
      <span className="roll" data-text={children}><span>{children}</span></span>
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={`roll-link ${className}`}>{inner}</a>
  ) : (
    <Link href={href} className={`roll-link ${className}`}>{inner}</Link>
  );
}
