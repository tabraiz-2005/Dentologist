import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="font-mono text-sm uppercase tracking-[0.14em] text-iris">Error 404</p>
        <h1 className="display mt-6 text-6xl sm:text-8xl">This page has gone missing.</h1>
        <p className="mt-6 text-lg text-muted">Unlike your future patients, we hope.</p>
        <Link href="/" className="btn-dark mt-10">Back to home</Link>
      </div>
    </section>
  );
}
