import Link from 'next/link';
import { appName } from '@/lib/shared';
import { source } from '@/lib/source';

export default function HomePage() {
  const products = source.getPageTree().children;

  return (
    <main id="main" className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">{appName}</h1>
      <p className="mt-4 max-w-2xl text-lg text-fd-muted-foreground">
        Documentation, setup instructions and learning paths for XCorp products.
      </p>
      <section aria-labelledby="products" className="mt-12">
        <h2 id="products" className="text-xl font-semibold">
          Products
        </h2>
        {products.length === 0 ? (
          <p className="mt-4 text-fd-muted-foreground">No documentation has been published yet.</p>
        ) : (
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {products.map((node) => {
              const href = node.type === 'page' ? node.url : node.type === 'folder' ? node.index?.url : undefined;
              if (!href) return null;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className="block rounded-lg border border-fd-border p-5 transition-colors hover:bg-fd-accent"
                  >
                    <span className="font-medium">{node.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </main>
  );
}
