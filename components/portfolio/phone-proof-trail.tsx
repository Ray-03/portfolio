import { motion } from "framer-motion";

type ProofTrailProps = {
  achievements: string[];
  reducedMotion: boolean;
};

export function PhoneProofTrail({
  achievements,
  reducedMotion,
}: ProofTrailProps) {
  return (
    <div aria-hidden data-achievement-reveal className="pointer-events-none absolute inset-0">
      <motion.ul
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.18 }}
        className="absolute inset-x-2 bottom-2 grid gap-1 border-l-2 border-primary/75 bg-background/90 px-3 py-2 text-xs leading-snug text-foreground"
      >
        {achievements.map((achievement, index) => (
          <motion.li
            key={achievement}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reducedMotion ? { duration: 0 } : { duration: 0.28, delay: 0.09 * index }}
          >
            {achievement}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
