import type { ComponentProps } from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva } from 'class-variance-authority'
import { twMerge } from 'tailwind-merge'

const variants = cva('ds-button', {
  variants: { variant: { primary: 'ds-primary', secondary: 'ds-secondary' } },
  defaultVariants: { variant: 'secondary' },
})

export function Button({ asChild, variant, className, ...props }: ComponentProps<'button'> & {
  asChild?: boolean
  variant?: 'primary' | 'secondary'
}) {
  const Element = asChild ? Slot : 'button'
  return <Element {...(!asChild && {type:'button'})} {...props}
    data-primary={variant === 'primary' ? '' : undefined}
    className={twMerge(variants({variant}), className)} />
}

export function Input({className,...props}: ComponentProps<'input'>) {
  return <input {...props} className={twMerge('ds-input',className)} />
}
