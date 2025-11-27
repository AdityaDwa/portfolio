import { useRef } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Tooltip } from "react-tooltip";

import { dockApps } from "#constants";

export default function Dock() {
  const dockRef = useRef(null);

  useGSAP(() => {
    const dockElement = dockRef.current;

    if (!dockElement) {
      return;
    }

    const dockIcons = dockElement.querySelectorAll(".dock-icon");

    function animateIcons(mouseXPosition) {
      const { left } = dockElement.getBoundingClientRect();

      dockIcons.forEach((icon) => {
        const { left: iconLeft, width: iconWidth } =
          icon.getBoundingClientRect();

        const iconCenter = iconLeft - left + iconWidth / 2;

        const distance = Math.abs(mouseXPosition - iconCenter);
        const intensity = Math.exp(-(distance ** 2.5) / 20000);

        gsap.to(icon, {
          scale: 1 + 0.25 * intensity,
          y: -15 * intensity,
          duration: 0.2,
          ease: "power1.out",
        });
      });
    }

    function handleMouseMove(event) {
      const { left } = dockElement.getBoundingClientRect();

      animateIcons(event.clientX - left);
    }

    function resetDockIcons() {
      dockIcons.forEach((icon) => {
        gsap.to(icon, {
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "power1.out",
        });
      });
    }

    dockElement.addEventListener("mousemove", handleMouseMove);
    dockElement.addEventListener("mouseleave", resetDockIcons);

    return () => {
      dockElement.removeEventListener("mousemove", handleMouseMove);
      dockElement.removeEventListener("mouseleave", resetDockIcons);
    };
  }, []);

  return (
    <section id="dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map((eachApp) => (
          <div key={eachApp.id} className="relative flex justify-center">
            <button
              type="button"
              className="dock-icon"
              aria-label={eachApp.name}
              data-tooltip-id="dock-tooltip"
              data-tooltip-content={eachApp.name}
              data-tooltip-delay-show={150}
              disabled={!eachApp.canOpen}
              onClick={() => {}}
            >
              <img
                src={`/images/${eachApp.icon}`}
                alt={eachApp.name}
                loading="lazy"
                className={
                  eachApp.canOpen ? "" : "opacity-20 cursor-not-allowed"
                }
              />
            </button>
          </div>
        ))}
        <Tooltip id="dock-tooltip" place="top" className="tooltip" />
      </div>
    </section>
  );
}
