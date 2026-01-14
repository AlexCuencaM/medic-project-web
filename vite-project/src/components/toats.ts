export function toastHtml(message: string, type: "is-success" | "is-danger" | "is-warning" = "is-success") {
  return `
    <div class="notification ${type}">
      ${escapeHtml(message)}
    </div>
  `;
}

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
