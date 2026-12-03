import { MotionConfig } from 'framer-motion';

export function MotionConfigWrapper({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
