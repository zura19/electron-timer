"use client";

export default function GlobalError() {
  return (
    <html lang="en">
      <body>
        <main className="flex min-h-screen items-center justify-center bg-background p-8 text-foreground">
          <div className="max-w-md text-center">
            <h1 className="text-2xl font-semibold">Something went wrong</h1>
            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">
              Refresh the app to try again.
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
