import clsx from 'clsx'

export function Badge({ children, className, tone = 'neutral', ...props }) {
  return (
    <span
      className={clsx(
        'badge',
        tone === 'neutral' && 'badge-neutral',
        tone === 'info' && 'badge-info',
        tone === 'success' && 'badge-success',
        tone === 'warn' && 'badge-warn',
        tone === 'danger' && 'badge-danger',
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
