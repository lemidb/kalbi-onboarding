import { motion, useReducedMotion } from "framer-motion";

// Restrained scroll reveal: fade + a small rise, once, respecting reduced-motion.
export default function Reveal({ children, delay = 0, y = 20, as = "div", ...rest }) {
  const MotionTag = motion[as] || motion.div;
  const reduce = useReducedMotion();
  if (reduce) {
    return <MotionTag {...rest}>{children}</MotionTag>;
  }
  return (
    <MotionTag
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}
