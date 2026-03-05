import { useEffect, useRef } from "react";
import gsap from "../utils/gsap.config";

/**
 * useGSAP — GSAP context with automatic cleanup on unmount.
 * @param {Function} callback - receives gsap context object
 * @param {Array} deps - dependency array (like useEffect)
 */
export function useGSAP(callback, deps = []) {
    const ctx = useRef(null);

    useEffect(() => {
        ctx.current = gsap.context(callback);
        return () => {
            ctx.current && ctx.current.revert();
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    return ctx;
}
