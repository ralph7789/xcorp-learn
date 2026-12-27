'use client';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" role="alert" className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-6 py-24">
      <h1 className="text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-4 text-fd-muted-foreground">This page could not be loaded. Please try again.</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 w-fit rounded-md border border-fd-border px-4 py-2 hover:bg-fd-accent"
      >
        Try again
      </button>
    </main>
  );
}
