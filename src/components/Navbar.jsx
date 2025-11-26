import dayjs from "dayjs";

import logoImg from "/images/logo.svg";

import { navLinks, navIcons } from "#constants/index.js";

export default function Navbar() {
  return (
    <nav>
      <div>
        <img src={logoImg} alt="logo" />
        <p className="font-bold">Aditya's Portfolio</p>
        <ul>
          {navLinks.map((item) => (
            <li key={item.key}>{item.name}</li>
          ))}
        </ul>
      </div>

      <div>
        <ul>
          {navIcons.map((icon) => (
            <li key={icon.id}>
              <img src={icon.img} alt={`icon-${icon.id}`} />
            </li>
          ))}
        </ul>

        <time>{dayjs().format("ddd MMM D hh:mm A")}</time>
      </div>
    </nav>
  );
}
