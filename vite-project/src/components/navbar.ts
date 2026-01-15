export function navbar(active?: string) {
  return `
<nav class="navbar is-link" role="navigation" aria-label="main navigation">
  <div class="navbar-brand">
    <a class="navbar-item" href="/">
      <strong>Hospital</strong>
    </a>

    <a role="button" class="navbar-burger" aria-label="menu" aria-expanded="false">
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
      <span aria-hidden="true"></span>
    </a>
  </div>

  <div class="navbar-menu">
    <div class="navbar-start">
      ${navItem("Doctores", "/doctores.html", active === "doctores")}
      ${navItem("Camas", "/camas.html", active === "camas")}
      ${navItem("Pacientes", "/pacientes.html", active === "pacientes")}
      ${navItem("Ingresos", "/ingresos.html", active === "ingresos")}
      ${navItem("Tratamientos", "/tratamientos.html", active === "tratamientos")}
    </div>
  </div>
</nav>
`;
}

function navItem(label: string, href: string, isActive: boolean) {
  return `
<a class="navbar-item ${isActive ? "is-active" : ""}" href="${href}">
  ${label}
</a>
`;
}
