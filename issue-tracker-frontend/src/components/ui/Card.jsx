import clsx from 'clsx'

export function Card({ className, ...props }) {
  return <div className={clsx('card', className)} {...props} />
}

export function CardHeader({ className, ...props }) {
  return <div className={clsx('card-header', className)} {...props} />
}

export function CardTitle({ className, ...props }) {
  return <div className={clsx('card-title', className)} {...props} />
}

export function CardBody({ className, ...props }) {
  return <div className={clsx('card-body', className)} {...props} />
}

