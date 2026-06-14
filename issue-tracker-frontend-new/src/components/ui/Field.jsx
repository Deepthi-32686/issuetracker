import clsx from 'clsx'

export function Label({ children, className, ...props }) {
  return (
    <label className={clsx('label', className)} {...props}>
      {children}
    </label>
  )
}

export function Input({ className, ...props }) {
  return <input className={clsx('input', className)} {...props} />
}

export function Select({ children, className, ...props }) {
  return (
    <select className={clsx('select', className)} {...props}>
      {children}
    </select>
  )
}

export function Textarea({ className, ...props }) {
  return <textarea className={clsx('textarea', className)} {...props} />
}
