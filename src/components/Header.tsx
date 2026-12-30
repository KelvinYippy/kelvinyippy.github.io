"use client";
import { NAVIGATION } from "@/app/constants";
import { MobileHeader } from "./MobileHeader";

export const Header = () => {
    return (
        <header className="sticky top-0 inset-x-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]">
            <nav
                className="flex items-center justify-between px-6 py-5 lg:px-8"
                aria-label="Global"
            >
                {/* Logo */}
                <div className="flex">
                    <a
                        href="/"
                        className="text-lg font-bold tracking-tight text-[var(--foreground)] transition-colors hover:text-[var(--accent)]"
                        aria-label="Kelvin Yip - Home"
                    >
                        KY
                    </a>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex md:gap-x-10">
                    {NAVIGATION.map((item) => (
                        <a
                        key={item.name}
                        href={item.href}
                        {...item.rest}
                        className="text-sm font-medium text-[var(--foreground-muted)] transition-colors hover:text-[var(--accent)]"
                        >
                        {item.name}
                        </a>
                    ))}
                </div>

                {/* Mobile Navigation */}
                <div className="md:hidden">
                    <MobileHeader />
                </div>
            </nav>
        </header>
    );
};
