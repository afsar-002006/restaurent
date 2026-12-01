import { motion } from 'motion/react';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface TextRevealProps {
  children: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  delay?: number;
  stagger?: number;
}

export default function TextReveal({
  children,
  className = '',
  as: Component = 'h2',
  delay = 0,
  stagger = 0.035
}: TextRevealProps) {
  const { shouldSimplifyHeavyEffects } = useDeviceCapabilities();
  const words = children.split(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldSimplifyHeavyEffects ? 0 : stagger,
        delayChildren: shouldSimplifyHeavyEffects ? 0 : delay
      }
    }
  };

  const wordVariants = {
    hidden: {
      opacity: 0,
      y: shouldSimplifyHeavyEffects ? 8 : 28,
      ...(shouldSimplifyHeavyEffects ? {} : { filter: 'blur(4px)' })
    },
    visible: {
      opacity: 1,
      y: 0,
      ...(shouldSimplifyHeavyEffects ? {} : { filter: 'blur(0px)' }),
      transition: {
        duration: shouldSimplifyHeavyEffects ? 0.35 : 0.85,
        ease: 'easeOut' as const
      }
    }
  };

  return (
    <Component className={`inline-block overflow-hidden ${className}`}>
      <motion.span
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="inline-flex flex-wrap gap-x-[0.28em] gap-y-1"
      >
        {words.map((word, i) => (
          <motion.span
            key={`${word}-${i}`}
            variants={wordVariants}
            className="inline-block transform-gpu"
          >
            {word}
          </motion.span>
        ))}
      </motion.span>
    </Component>
  );
}
