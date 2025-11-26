import { useState, useEffect } from "react";

import dayjs from "dayjs";

import logoImg from "/images/logo.svg";

import { navLinks, navIcons } from "#constants";

export default function Navbar() {
  const [currentTime, setCurrentTime] = useState(
    dayjs().format("ddd MMM D hh:mm A")
  );

  useEffect(() => {
    const pollingTimer = setInterval(() => {
      setCurrentTime(dayjs().format("ddd MMM D hh:mm A"));
      console.log("timeupdate");
    }, 1000);

    return () => clearInterval(pollingTimer);
  });

  return (
    <nav>
      <div>
        <img src={logoImg} alt="logo" />
        <p className="font-bold">Aditya's Portfolio</p>
        <ul>
          {navLinks.map((item) => (
            <li key={item.id}>{item.name}</li>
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

        <time>{currentTime}</time>
      </div>
    </nav>
  );
}
