"use client";

export default function ThemeToggle() {
    function toggleTheme() {
        const root = document.documentElement;
        const theme = root.dataset.theme === "dark" ? "light" :"dark";
        root.dataset.theme = theme;
        localStorage.setItem("theme", theme);
    }

    return (
        <button type="button" onClick={toggleTheme} className="text-accent">
            Changer de thème
        </button>
    );
}