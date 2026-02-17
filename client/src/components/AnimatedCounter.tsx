import { motion, useSpring, useTransform, useInView } from "framer-motion";
import { useEffect, useRef } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  id?: string; // Kept for compatibility but unused for session storage now
}

export default function AnimatedCounter({ 
  value, 
  suffix = "", 
  prefix = "", 
  duration = 2,
  id
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  
  const spring = useSpring(0, {
    duration: duration * 1000,
    bounce: 0,
  });
  
  const displayValue = useTransform(spring, (current) => 
    Math.round(current).toLocaleString()
  );

  useEffect(() => {
    if (inView) {
      spring.set(value);
    }
  }, [inView, value, spring]);

  return (
    <span className="inline-flex items-center">
      {prefix}
      <motion.span ref={ref}>{displayValue}</motion.span>
      {suffix}
    </span>
  );
}
