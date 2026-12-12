import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="font-mono text-sm text-sky-300">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1>
        <Link href="/" className="mt-6 inline-block rounded-full border border-white/15 px-5 py-2.5 text-sm hover:bg-white/5">
          Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
