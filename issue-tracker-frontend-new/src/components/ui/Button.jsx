import clsx from 'clsx'

export function Button({ children, className, variant = 'primary', ...props }) {
  return (
    <button
      className={clsx(
        'btn',
        variant === 'primary' && 'btn-primary',
        variant === 'secondary' && 'btn-secondary',
        variant === 'ghost' && 'btn-ghost',
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
}
