export function simpleTable(headers: string[], rows: string[][]) {
  return `
    <table class="table is-fullwidth is-striped is-hoverable">
      <thead>
        <tr>${headers.map(h => `<th>${h}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}
      </tbody>
    </table>
  `;
}
