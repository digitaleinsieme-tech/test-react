import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const x = 1;
  const location = useLocation();
  const currentPath = location.pathname;

  // Array dei link
  const links = [
    { name: "Home", to: "/" },
    { name: "Servizi", to: "/servizi" },
    { name: "Chi siamo", to: "/chi-siamo" },
    { name: "Contatti", to: "/contatti" },
    { name: "Cards", to: "/cards" },
    { name: "Posts", to:'/posts' },
    { name: "Form", to:'/form' },
  ];

  return (
    <nav className={`bg-black p-4 ${x === 1 ? "rounded-lg" : ""}`}>
      <ul className="flex gap-4 text-white">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className={`hover:text-gray-200 ${
                currentPath === link.to ? "font-bold underline bg-white rounded-lg p-1" : ""
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavBar;
