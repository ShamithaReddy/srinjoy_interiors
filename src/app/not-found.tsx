import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-navy pt-[68px] text-ivory">
      <div className="container-x text-center">
        <p className="eyebrow justify-center text-brass-400">404</p>
        <h1 className="mt-4 text-display-lg text-ivory">This room doesn&apos;t exist (yet)</h1>
        <p className="mx-auto mt-4 max-w-md text-ivory/70">
          The page you&apos;re looking for may have moved or been redesigned. Let&apos;s get you back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn-primary">Back to home</Link>
          <Link href="/portfolio" className="btn-ghost-light">Browse the portfolio</Link>
        </div>
      </div>
    </section>
  );
}
