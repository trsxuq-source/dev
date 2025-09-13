"use client";

import { useEffect } from "react";

export function TawkToScript() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.Tawk_API) return;
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://embed.tawk.to/68c504d82ee28e191e531dec/1j50pls4b";
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    document.head.appendChild(script);
    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return null;
}
