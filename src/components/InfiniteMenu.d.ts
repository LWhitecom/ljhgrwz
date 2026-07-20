import type { FunctionComponent } from 'react'

export interface InfiniteMenuItem {
  image: string
  title: string
  description: string
}

declare const InfiniteMenu: FunctionComponent<{
  items?: InfiniteMenuItem[]
  scale?: number
  onOpen?: (index: number) => void
}>

export default InfiniteMenu
