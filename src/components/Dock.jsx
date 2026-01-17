import { useRef } from "react";
import { dockApps } from "../constants";
import { Tooltip } from "react-tooltip";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import useWindowStore from "../store/Window";

function Dock() {
  const dockRef = useRef(null);
  const { openWindow, closeWindow, windows } = useWindowStore();

  // useGSAP(() => {
  //   const dock = dockRef.current;
  //   if (!dock) return;
  //   const icons = dock.querySelectorAll(".dock-icon");

  //   const animateIcons = (mouseX) => {
  //     const { left } = dock.getBoundingClientRect();

  //     icons.forEach((icon) => {
  //       const { left: IconLeft, width } = icon.getBoundingClientRect();

  //       const center = IconLeft - left + width / 2;
  //       const distance = Math.abs(mouseX - center);
  //       const intensity = Math.exp(-(distance ** 2.5) / 20000);

  //       gsap.to(icon, {
  //         scale: 1 + 0.25 + intensity,
  //         y: -15 * intensity,
  //         duration: 0.2,
  //         ease: "power2.out",
  //       });
  //     });
  //   };
  //   const handleMouse = (e) => {
  //     const { left } = dock.getBoundingClientRect();
  //     animateIcons(e.clientX - left);
  //   };

  //   const resetIcons = () => {
  //     icons.forEach((icon) => {
  //       gsap.to(icon, {
  //         scale: 1,
  //         y: 0,
  //         duration: 0.3,
  //       });
  //     });
  //   };
  //   dock.addEventListener("mousemove", handleMouse);
  //   dock.addEventListener("mouseleave", resetIcons);

  //   return () => {
  //     dock.removeEventListener("mousemove", handleMouse);
  //     dock.removeEventListener("mouseleave", resetIcons);
  //   };
  // }, []);

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;

    const icons = Array.from(dock.querySelectorAll(".dock-icon"));

    const MAX_DISTANCE = 120;
    const MAX_SCALE = 2;
    const MAX_LIFT = 40;

    const handleMouseMove = (e) => {
      const dockLeft = dock.getBoundingClientRect().left;
      const mouseX = e.clientX - dockLeft;

      icons.forEach((icon) => {
        const { left, width } = icon.getBoundingClientRect();
        const center = left - dockLeft + width / 2;

        const distance = Math.abs(mouseX - center);
        const t = Math.max(0, 1 - distance / MAX_DISTANCE);

        gsap.set(icon, {
          scale: 1 + t * (MAX_SCALE - 1),
          y: -t * MAX_LIFT,
          zIndex: Math.round(t * 10),
        });
      });
    };

    const resetIcons = () => {
      icons.forEach((icon) => {
        gsap.to(icon, {
          scale: 1,
          y: 0,
          duration: 0.35,
          ease: "power3.out",
        });
      });
    };

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", resetIcons);

    return () => {
      dock.removeEventListener("mousemove", handleMouseMove);
      dock.removeEventListener("mouseleave", resetIcons);
    };
  }, []);

  const toggleApp = (app) => {
    if (!app.canOpen) return;
    const window = windows[app.id];

    if (!window) {
      console.log("Window not Found for App ");
      return;
    }

    if (window.isOpen) {
      closeWindow(app.id);
    } else {
      openWindow(app.id);
    }
    console.log(window);
  };
  return (
    <section id="dock">
      <div ref={dockRef} className="dock-container">
        {dockApps.map(({ id, name, icon, canOpen }) => (
          <div key={id} className="relative flex justify-center">
            <button
              type="button"
              className="dock-icon"
              aria-label={name}
              data-tooltip-id="dock-tooltip"
              data-tooltip-content={name}
              data-tooltip-delay-show={150}
              disabled={!canOpen}
              onClick={() => toggleApp({ id, canOpen })}
            >
              <img
                src={`/images/${icon}`}
                alt={name}
                loading="lazy"
                className={canOpen ? "" : "opacity-60"}
              />
            </button>
          </div>
        ))}
        <Tooltip id="dock-tooltip" place="top" className="tooltip" />
      </div>
    </section>
  );
}

export default Dock;
