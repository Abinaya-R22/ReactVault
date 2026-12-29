const ActionButton = ({ variant, children }) => {
  const styles =
    variant === "danger"
      ? "bg-red-600 hover:bg-red-700 text-white"
      : "bg-blue-600 hover:bg-blue-700 text-white";

  return (
    <button
      type="button"
      className={`mx-2 rounded-lg px-4 py-2 text-sm font-semibold shadow-xs transition-colors ${styles}`}
    >
      {children}
    </button>
  );
};
export default ActionButton;
