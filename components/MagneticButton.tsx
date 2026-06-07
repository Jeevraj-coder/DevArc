"use client";

import {
  motion,
  useMotionValue,
  useSpring
} from "framer-motion";

export default function MagneticButton({
  children
}: {
  children: React.ReactNode;
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x);
  const springY = useSpring(y);

  const move = (
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    const rect =
      e.currentTarget.getBoundingClientRect();

    x.set(
      (e.clientX -
        rect.left -
        rect.width / 2) *
        0.3
    );

    y.set(
      (e.clientY -
        rect.top -
        rect.height / 2) *
        0.3
    );
  };

  return (
    <motion.button
      onMouseMove={move}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{
        x: springX,
        y: springY
      }}
      className="
      px-8
      py-4
      bg-orange-500
      rounded-2xl
      font-semibold
      gold-glow
      "
    >
      {children}
    </motion.button>
  );
}
