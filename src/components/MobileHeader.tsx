
"use client";

import { NAVIGATION } from "@/app/constants";
import React, { useState, useEffect } from "react";

export const MobileHeader = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const closeMenu = () => setIsOpen(false);
        if (isOpen) {
            document.addEventListener("click", closeMenu);
        }
        return () => document.removeEventListener("click", closeMenu);
    }, [isOpen]);

    const toggleMenu = () => setIsOpen((prev) => !prev);

    const stopPropagation = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
        e.stopPropagation();
    };

    return (
        <div className="md:hidden">
            <button
                onClick={toggleMenu}
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isOpen}
                className="text-[var(--foreground-muted)] transition-colors hover:text-[var(--accent)] focus:outline-none"
            >
                {isOpen ? (
                <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                    />
                </svg>
                ) : (
                <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6h16M4 12h16M4 18h16"
                    />
                </svg>
                )}
            </button>

            {isOpen && (
                <div
                    onClick={stopPropagation}
                    className="fixed right-0 top-0 z-50 h-screen w-64 border-l border-[var(--border)] bg-[var(--surface)] px-6 py-6 shadow-lg"
                >
                    <div className="mb-8 flex justify-end">
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close navigation menu"
                            className="text-[var(--foreground-muted)] transition-colors hover:text-[var(--accent)]"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                aria-hidden="true"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    </div>

                    <ul className="space-y-6 text-right">
                        {NAVIGATION.map((item) => (
                            <li key={item.name}>
                                <a
                                    href={item.href}
                                    {...item.rest}
                                    onClick={() => setIsOpen(false)}
                                    className="text-sm font-medium text-[var(--foreground-muted)] transition-colors hover:text-[var(--accent)]"
                                >
                                    {item.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};
