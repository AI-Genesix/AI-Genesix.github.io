import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Maxime Launay - TCG",
    description: "Mon parcours et mes résultats dans le TCG Pokémon"
}

export default function TcgPage() {
    return (
        <main className="flex-1">
            <h1>TCG</h1>
        </main>
    )
}