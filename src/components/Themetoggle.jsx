
export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <div style={{ padding: "12px 20px", display: "flex", justifyContent: "flex-end" }}>
      <button onClick={toggleTheme}>
        {theme === "light" ? "🌙 Dark" : "☀️ Light"}
      </button>
    </div>
  );
}
