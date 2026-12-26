import ThemeToggle from "@/components/ThemeToggle";
import Link from "next/link";

export default function Header() {
    return (
        <header>
            <nav>
                <Link href="/#accueil">Accueil</Link>
                <Link href="/#projets">Projets</Link>
                <Link href="/#experiences">Expériences</Link>
                <Link href="/#competences">Compétences</Link>
                <Link href="/#contact">Contact</Link>
            </nav>
            <Link href="/tcg">TCG</Link>
            <ThemeToggle />
        </header>
    )
}
