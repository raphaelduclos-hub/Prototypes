import type { FC, ReactNode, MouseEventHandler, ChangeEventHandler, CSSProperties } from 'react'

interface TextAreaProps {
  id: string
  label?: string
  placeholder?: string
  value?: string
  onChange?: ChangeEventHandler<HTMLTextAreaElement>
  disabled?: boolean
  readOnly?: boolean
  primaryAction?: {
    label: string
    onClick: () => void
    disabled?: boolean
    size?: 'small' | 'medium'
  } | null
  style?: CSSProperties
  className?: string
  rows?: number
  [key: string]: unknown
}

interface NaosButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'subtle' | 'ai' | 'ai-tertiary'
  color?: 'primary' | 'destructive' | 'upgrade' | 'ghost'
  size?: 'small' | 'medium'
  label?: string
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  onClick?: MouseEventHandler<HTMLButtonElement>
  icon?: (() => ReactNode) | ReactNode
  iconAlone?: boolean
  ariaLabel?: string
  className?: string
  [key: string]: unknown
}

declare module '@dtsl/react/dist/components/NaosButton' {
  export const NaosButton: FC<NaosButtonProps>
}

declare module '@dtsl/react/dist/components/Input' {
  export const TextArea: FC<TextAreaProps>
}

declare module '@dtsl/icons/dist/icons/react/Aura' {
  import type { FC, SVGProps } from 'react'
  interface AuraProps extends SVGProps<SVGSVGElement> {
    isAnimate?: boolean
    animateOnInteraction?: boolean
    color?: string
    className?: string
  }
  const SvgAura: FC<AuraProps>
  export default SvgAura
}
