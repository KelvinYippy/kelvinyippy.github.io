export default function Home() {
    return (
        <main className="flex min-h-[75vh] flex-col justify-center px-6 py-20 md:px-12 lg:px-24">
            <div className="mx-auto w-full max-w-5xl space-y-8">
                <div className="text-2xl md:text-4xl font-bold">Hi, I&apos;m Kelvin.</div>
                <div className="text-xl md:text-2xl">
                    I build software and take pictures.
                </div>
                <div>
                    I&apos;m a fullstack software engineer interested in building impactful user-facing products and exploring new technologies.
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-4">
                    <a
                        href="/products"
                        className="rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)]"
                    >
                        My Projects
                    </a>
                    <a
                        href="/photos"
                        className="rounded-md border border-[var(--border)] px-6 py-3 text-sm font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                        My Photos
                    </a>
                </div>
                {/* <a
                    href="/about"
                    className="inline-block pt-5 text-sm font-medium
                        text-[var(--foreground-muted)]
                        transition-colors hover:text-[var(--accent)]"
                >
                    More about me
                </a> */}
            </div>
        </main>
    );
}