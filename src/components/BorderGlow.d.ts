import type { FunctionComponent, ReactNode } from 'react'

declare const BorderGlow: FunctionComponent<{
  children?: ReactNode
  className?: string
  edgeSensitivity?: number
  glowColor?: string
  backgroundColor?: string
  borderRadius?: number
  glowRadius?: number
  glowIntensity?: number
  coneSpread?: number
  animated?: boolean
  colors?: string[]
  fillOpacity?: number
}>

export default BorderGlow
