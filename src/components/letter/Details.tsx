import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Star({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M12 1c0 8-3 11-11 11 8 0 11 3 11 11 0-8 3-11 11-11-8 0-11-3-11-11Z"
        stroke="currentColor"
        strokeWidth=".8"
      />
    </svg>
  );
}
export function Divider() {
  return (
    <div className="letter-divider" aria-hidden="true">
      <span />
      <Star />
      <span />
    </div>
  );
}
export function Continue({
  to,
  children = "Continue",
}: {
  to: "/" | "/memories" | "/note";
  children?: ReactNode;
}) {
  return (
    <Link to={to} className="continue-link">
      <span>{children}</span>
      <ArrowRight size={17} strokeWidth={1.3} />
    </Link>
  );
}
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 18, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0 : 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function Botanical() {
  return (
    <svg className="botanical" viewBox="0 0 200 300" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth=".8">
        <path d="M32 292C70 219 120 133 140 24M68 228C51 197 34 174 9 165M87 194c31-8 59-22 89-49M110 145C95 111 77 94 53 80M128 91c20-9 44-28 57-54" />
        <path d="M140 24c-15 12-21 28-15 44 15-9 21-25 15-44ZM9 165c27-4 46 14 49 43-23-6-40-20-49-43ZM176 145c-6 28-28 43-61 39 14-20 34-33 61-39ZM53 80c26-1 45 18 47 44-25-8-40-22-47-44ZM185 37c0 22-16 41-39 44 6-21 21-37 39-44Z" />
      </g>
    </svg>
  );
}
