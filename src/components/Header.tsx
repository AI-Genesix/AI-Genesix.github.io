"use client"

import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [open, setOpen] = useState(false);
    return (
        <header className="sticky top-0 z-10 bg-background flex flex-wrap items-center gap-6 px-6 py-4 border-b border-accent">
            <Link href="/#accueil" className="mr-auto hover:text-accent">Maxime Launay</Link>
            <nav className={`${open ? "flex" : "hidden"} flex flex-wrap gap-4 md:order-none md:flex md:w-auto md:flex-row`} id="menu">
                <Link href="/#projets" className="hover:text-accent" onClick={() => setOpen(false)}>Projets</Link>
                <Link href="/#experiences" className="hover:text-accent" onClick={() => setOpen(false)}>Expériences</Link>
                <Link href="/#competences" className="hover:text-accent" onClick={() => setOpen(false)}>Compétences</Link>
                <Link href="/#contact" className="hover:text-accent" onClick={() => setOpen(false)}>Contact</Link>
            </nav>
            <Link href="/tcg" className="hover:text-accent">TCG</Link>
            <ThemeToggle />

            <button
                type="button"
                className="md:hidden"
                aria-expanded={open}
                aria-controls="menu"
                onClick={() => setOpen(!open)}
            >
                Menu
            </button>
        </header>
    )
}
