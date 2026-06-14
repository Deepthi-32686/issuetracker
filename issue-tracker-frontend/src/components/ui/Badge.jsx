import clsx from 'clsx'

export function Badge({ tone = 'neutral', className, ...props }) {
  return <span className={clsx('badge', `badge-${tone}`, className)} {...props} />
}

