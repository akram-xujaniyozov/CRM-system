import { TooltipProvider as Tooltip } from '@/shared/components/ui'

type Props = {
  children: React.ReactNode
}

export const TooltipProvider = ({ children }: Props) => {
  return <Tooltip delayDuration={300}>{children}</Tooltip>
}
