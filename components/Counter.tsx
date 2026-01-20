"use client";
import { useEffect, useState } from "react";
import { useInView, animate } from "framer-motion";
import { useRef } from "react";

export default function Counter({ value, suffix = "" }: { value: number, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true }); // Déclenche l'animation une seule fois

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2, // L'animation dure 2 secondes
        ease: "easeOut",
        onUpdate: (latest) => setCount(Math.floor(latest)),
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}