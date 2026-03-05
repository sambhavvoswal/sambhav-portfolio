import { useEffect, useState } from "react";

/**
 * useTouchDevice — returns true if the primary input is a touch/coarse pointer.
 */
export function useTouchDevice() {
    const [isTouch, setIsTouch] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia("(pointer: coarse)");
        setIsTouch(mediaQuery.matches);

        const handler = (e) => setIsTouch(e.matches);
        mediaQuery.addEventListener("change", handler);
        return () => mediaQuery.removeEventListener("change", handler);
    }, []);

    return isTouch;
}
