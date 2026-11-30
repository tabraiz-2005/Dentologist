import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-ink px-6 pt-24 text-center text-white">
      <div>
        <p className="font-display text-8xl text-mint-300">404</p>
        <h1 className="mt-4 text-4xl">This page has gone missing.</h1>
        <p className="mt-3 text-white/60">Unlike your future patients, we hope.</p>
        <Link href="/" className="btn-mint mt-8">Back to home</Link>
      </div>
    </section>
  );
}
