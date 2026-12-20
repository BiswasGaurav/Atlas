import Link from "next/link";
import { site } from "@/content/site";
import LocalTime from "./LocalTime";
import RollLink from "./RollLink";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="brand">{site.shortName}</Link>
        <LocalTime />
        <nav className="nav" aria-label="Main">
          <RollLink href="/#work">Work</RollLink>
          <RollLink href="/#about">About</RollLink>
          <RollLink href="/notes">Notes</RollLink>
          <RollLink href="/#contact">Contact</RollLink>
        </nav>
      </div>
    </header>
  );
}
