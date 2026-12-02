import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva('btn', {
  variants: {
    variant: {
      solid: 'btn-solid',
      gold: 'btn-gold',
      line: 'btn-line',
      quiet: 'btn-quiet',
    },
    size: {
      default: '',
      sm: 'min-h-[42px] text-[0.82rem] px-[1rem]',
      block: 'w-full',
    },
  },
  defaultVariants: { variant: 'solid', size: 'default' },
})

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
    )
  },
)
Button.displayName = 'Button'
