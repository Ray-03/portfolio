import {
  animate,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useEffect } from "react";

const FLIGHT_SECONDS = 0.36;

type ProofTrailProps = {
  achievements: string[];
  muzzleX: MotionValue<number>;
  muzzleY: MotionValue<number>;
};

export function PhoneProofTrail({
  achievements,
  muzzleX,
  muzzleY,
}: ProofTrailProps) {
  const reduceMotion = useReducedMotion();
  const phase = useMotionValue(0);
  // Allow the projectile to cross the left edge of the transparent canvas.
  const x = useTransform(() => muzzleX.get() - (muzzleX.get() + 44) * phase.get());
  const y = useTransform(() => muzzleY.get() + phase.get() * 6);
  const projectileOpacity = useTransform(phase, [0, 0.06, 0.7, 1], [0, 1, 1, 0]);

  useEffect(() => {
    if (reduceMotion) return;
    const flight = animate(phase, 1, { duration: FLIGHT_SECONDS, ease: "linear" });
    return () => flight.stop();
  }, [phase, reduceMotion]);

  return (
    <div aria-hidden data-achievement-reveal className="pointer-events-none absolute inset-0">
      {!reduceMotion && (
        <motion.span
          data-projectile
          style={{ x, y, opacity: projectileOpacity }}
          className="absolute top-0 left-0 flex -translate-y-1/2 items-center motion-reduce:hidden"
        >
          <span className="h-1.5 w-3 rounded-l-full rounded-r-sm bg-[#f6ce75] shadow-[0_0_8px_#e8a541]" />
          <span className="h-px w-7 bg-gradient-to-r from-[#e8a541] to-transparent" />
        </motion.span>
      )}
      <motion.ul
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.18, delay: FLIGHT_SECONDS }}
        className="absolute inset-x-2 bottom-2 grid gap-1 border-l-2 border-primary/75 bg-background/90 px-3 py-2 text-xs leading-snug text-foreground"
      >
        {achievements.map((achievement, index) => (
          <motion.li
            key={achievement}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.28, delay: FLIGHT_SECONDS + 0.09 * index }}
          >
            {achievement}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
