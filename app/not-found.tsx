import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap nf">
      <span className="label">404</span>
      <h1 className="p-title">Nothing here.</h1>
      <Link href="/" className="link" style={{ justifySelf: "start" }}>← Back home</Link>
    </section>
  );
}
