import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start justify-center px-6 py-24">
      <p className="text-sm font-medium text-fd-muted-foreground">404</p>
      <h1 className="mt-2 text-3xl font-semibold">Page not found</h1>
      <p className="mt-4 text-fd-muted-foreground">
        The page may have moved or been removed. Try searching, or go back to the home page.
      </p>
      <Link href="/" className="mt-8 rounded-md border border-fd-border px-4 py-2 hover:bg-fd-accent">
        Back to home
      </Link>
    </main>
  );
}
