export default function Button({
  children,
  onClick,
  type = "primary",
  fullWidth = true,
}) {
  return (
    <button
      onClick={onClick}
      className={`
        ${type === "primary" ? "primary-btn" : "secondary-btn"}
        ${fullWidth ? "full-width" : ""}
      `}
    >
      {children}
    </button>
  );
}