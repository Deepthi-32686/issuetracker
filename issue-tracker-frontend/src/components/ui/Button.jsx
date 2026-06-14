import clsx from 'clsx'

export function Button({
  as: Comp = 'button',
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  return (
    <Comp
      className={clsx('btn', `btn-${variant}`, `btn-${size}`, className)}
      {...props}
    />
  )
}

