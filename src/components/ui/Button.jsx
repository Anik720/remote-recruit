import { motion } from 'framer-motion'

const variants = {
  primary: `
    bg-rr-blue text-white border border-rr-blue
    hover:bg-blue-700 hover:border-blue-700
    focus-visible:ring-2 focus-visible:ring-rr-blue focus-visible:ring-offset-2
    transition-all duration-200
  `,
  secondary: `
    bg-white text-rr-blue border border-gray-200
    hover:border-rr-blue hover:bg-blue-50
    focus-visible:ring-2 focus-visible:ring-rr-blue focus-visible:ring-offset-2
    transition-all duration-200
  `,
  ghost: `
    bg-transparent text-gray-600 border border-transparent
    hover:text-rr-blue hover:bg-blue-50
    focus-visible:ring-2 focus-visible:ring-rr-blue focus-visible:ring-offset-2
    transition-all duration-200
  `,
  white: `
    bg-white text-rr-blue border border-white
    hover:bg-gray-50
    focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-rr-blue
    transition-all duration-200
  `,
  outline_white: `
    bg-transparent text-white border border-white/40
    hover:bg-white/10 hover:border-white/70
    focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-rr-blue
    transition-all duration-200
  `,
}

const sizes = {
  sm: 'px-4 py-2 text-sm font-medium',
  md: 'px-5 py-2.5 text-sm font-semibold',
  lg: 'px-6 py-3 text-base font-semibold',
  xl: 'px-8 py-4 text-base font-semibold',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  onClick,
  type = 'button',
  disabled = false,
  ...props
}) {
  const base = `
    inline-flex items-center justify-center gap-2
    font-semibold rounded-xl
    transition-all duration-200
    outline-none cursor-pointer
    disabled:opacity-60 disabled:cursor-not-allowed
  `

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  )
}
