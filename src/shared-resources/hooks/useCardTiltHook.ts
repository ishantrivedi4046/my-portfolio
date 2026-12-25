import { useEffect } from "react";

/** Apply pointer tilt to the selected card and remove listeners when its identity changes. */
export const useCardTiltHook = (observeElementId: string, containerId: string) => {
  useEffect(() => {
    const observedElement = document.getElementById(observeElementId);
    const container = observedElement?.querySelector<HTMLElement>(`#${containerId}`);
    if (!observedElement || !container) return;

    const setProperty = (property: string, value: string | number) => {
      container.style.setProperty(property, String(value));
    };
    const handleMouseMove = (event: MouseEvent) => {
      const rotationY = -(event.offsetX - container.clientWidth / 2) / 20;
      const rotationX = (event.offsetY - container.clientHeight / 2) / 20;
      setProperty("--rY", rotationY.toFixed(2));
      setProperty("--rX", rotationX.toFixed(2));
      setProperty("--bY", `${80 - Number((rotationY / 4).toFixed(2))}%`);
      setProperty("--bX", `${50 - Number((rotationX / 4).toFixed(2))}%`);
    };
    const handleMouseEnter = () => container.classList.add("container--active");
    const handleMouseLeave = () => {
      container.classList.remove("container--active");
      setProperty("--rY", 0);
      setProperty("--rX", 0);
      setProperty("--bY", "80%");
      setProperty("--bX", "50%");
    };

    observedElement.addEventListener("mousemove", handleMouseMove);
    observedElement.addEventListener("mouseenter", handleMouseEnter);
    observedElement.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      observedElement.removeEventListener("mousemove", handleMouseMove);
      observedElement.removeEventListener("mouseenter", handleMouseEnter);
      observedElement.removeEventListener("mouseleave", handleMouseLeave);
      handleMouseLeave();
    };
  }, [containerId, observeElementId]);
};
