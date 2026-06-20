// apps/client/src/lib/animations.js
// Comprehensive Framer Motion animation presets

import { motion } from 'framer-motion';

// Page Transitions
export const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};

export const pageTransition = {
  duration: 0.5,
  ease: 'easeInOut'
};

// Fade animations
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.5 }
};

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export const fadeInDown = {
  initial: { opacity: 0, y: -30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

// Scale animations
export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4 }
};

export const scaleHover = {
  whileHover: { scale: 1.05, transition: { duration: 0.2 } },
  whileTap: { scale: 0.95 }
};

// Slide animations
export const slideInLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.4 }
};

export const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.4 }
};

// Container animations (stagger children)
export const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

// Button animations
export const buttonHover = {
  whileHover: {
    scale: 1.02,
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
  },
  whileTap: { scale: 0.98 }
};

// Loading spinner
export const spinnerVariants = {
  animate: {
    rotate: 360,
    transition: {
      duration: 1,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};

// Skeleton loading
export const skeletonVariants = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%'],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'ease-in-out'
    }
  }
};

// Modal/Backdrop
export const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 }
};

export const modalVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 50 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 30
    }
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 50
  }
};

// Accordion
export const accordionVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: { height: 'auto', opacity: 1 }
};

// Dropdown
export const dropdownVariants = {
  hidden: { opacity: 0, y: -10, pointerEvents: 'none' },
  visible: {
    opacity: 1,
    y: 0,
    pointerEvents: 'auto',
    transition: { duration: 0.2 }
  }
};

// Sidebar
export const sidebarVariants = {
  hidden: { x: -300, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 100, damping: 20 }
  },
  exit: { x: -300, opacity: 0 }
};

// Notification/Toast
export const toastVariants = {
  initial: { opacity: 0, y: -20, x: 300 },
  animate: { opacity: 1, y: 0, x: 0 },
  exit: { opacity: 0, y: -20, x: 300 }
};

// Stagger container with custom timing
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0) => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren
    }
  }
});

// Scroll reveal animation
export const scrollRevealVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' }
  }
};

// Pulse animation
export const pulseVariants = {
  animate: {
    opacity: [1, 0.5, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

// Bounce animation
export const bounceVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 0.6,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

// Card hover effect
export const cardHoverVariants = {
  rest: {
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    y: 0
  },
  hover: {
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
    y: -5,
    transition: { type: 'spring', stiffness: 300, damping: 20 }
  }
};

// Badge entrance
export const badgeVariants = {
  initial: { scale: 0, rotate: -180 },
  animate: { scale: 1, rotate: 0 },
  transition: { type: 'spring', stiffness: 200, damping: 10 }
};

// Success check animation
export const checkmarkVariants = {
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
  transition: { duration: 0.5, ease: 'easeInOut' }
};

// Number counter animation
export const counterVariants = (from, to) => ({
  animate: {
    opacity: 1
  },
  transition: {
    duration: 1,
    ease: 'easeOut'
  }
});

// Floating animation
export const floatingVariants = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

// Gradient shift
export const gradientVariants = {
  animate: {
    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: 'linear'
    }
  }
};

// Slide in tabs
export const tabSlideVariants = {
  initial: { x: 20, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -20, opacity: 0 }
};

// Expand/Collapse smooth
export const expandVariants = {
  initial: { height: 0, opacity: 0 },
  animate: {
    height: 'auto',
    opacity: 1,
    transition: {
      height: { duration: 0.3 },
      opacity: { duration: 0.3 }
    }
  },
  exit: {
    height: 0,
    opacity: 0,
    transition: {
      height: { duration: 0.3 },
      opacity: { duration: 0.3 }
    }
  }
};

export default {
  pageVariants,
  pageTransition,
  fadeIn,
  fadeInUp,
  fadeInDown,
  scaleIn,
  scaleHover,
  slideInLeft,
  slideInRight,
  containerVariants,
  itemVariants,
  buttonHover,
  spinnerVariants,
  skeletonVariants,
  backdropVariants,
  modalVariants,
  accordionVariants,
  dropdownVariants,
  sidebarVariants,
  toastVariants,
  cardHoverVariants,
  floatingVariants
};
