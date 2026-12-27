import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";

export default function Header() {
    return (
        <header className="sticky top-0 z-10 bg-background flex flex-wrap items-center gap-6 px-6 py-4 border-b border-accent">
            <nav className="flex flex-wrap gap-4 mr-auto">
                <Link href="/#accueil" className="hover:text-accent">Accueil</Link>
                <Link href="/#projets" className="hover:text-accent">Projets</Link>
                <Link href="/#experiences" className="hover:text-accent">Expériences</Link>
                <Link href="/#competences" className="hover:text-accent">Compétences</Link>
                <Link href="/#contact" className="hover:text-accent">Contact</Link>
            </nav>
            <Link href="/tcg" className="hover:text-accent">TCG</Link>
            <ThemeToggle />
        </header>
    )
}
