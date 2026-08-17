'use client'

import * as React from 'react'
import { Popover as PopoverPrimitive } from '@base-ui/react/popover'

import { cn } from '@/lib/utils'

type PopoverAnchorContextValue = {
  anchor: Element | null
  setAnchor: React.Dispatch<React.SetStateAction<Element | null>>
}

const PopoverAnchorContext = React.createContext<PopoverAnchorContextValue | null>(null)

function Popover({
  ...props
}: PopoverPrimitive.Root.Props) {
  const [anchor, setAnchor] = React.useState<Element | null>(null)

  return (
    <PopoverAnchorContext.Provider value={{ anchor, setAnchor }}>
      <PopoverPrimitive.Root data-slot="popover" {...props} />
    </PopoverAnchorContext.Provider>
  )
}

function PopoverTrigger({
  ...props
}: PopoverPrimitive.Trigger.Props) {
  return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />
}

function PopoverContent({
  className,
  align = 'center',
  alignOffset = 0,
  anchor: positionerAnchor,
  portalContainer,
  side = 'bottom',
  sideOffset = 4,
  ...props
}: PopoverPrimitive.Popup.Props &
  Pick<
    PopoverPrimitive.Positioner.Props,
    'align' | 'alignOffset' | 'anchor' | 'side' | 'sideOffset'
  > & {
    portalContainer?: React.ComponentProps<typeof PopoverPrimitive.Portal>['container']
  }) {
  const anchorContext = React.useContext(PopoverAnchorContext)

  return (
    <PopoverPrimitive.Portal container={portalContainer}>
      <PopoverPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        anchor={
          positionerAnchor === undefined
            ? (anchorContext?.anchor ?? undefined)
            : positionerAnchor
        }
        side={side}
        sideOffset={sideOffset}
        className="isolate z-[calc(var(--sys-z-overlay)+1)]"
      >
        <PopoverPrimitive.Popup
          data-slot="popover-content"
          className={cn(
            'bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-72 origin-(--transform-origin) rounded-md border p-4 shadow-md outline-hidden',
            className,
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  )
}

function PopoverAnchor({
  ref,
  ...props
}: React.ComponentPropsWithRef<'span'>) {
  const setAnchor = React.useContext(PopoverAnchorContext)?.setAnchor
  const mergedRef = React.useCallback(
    (node: HTMLSpanElement | null) => {
      setAnchor?.(node)

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref, setAnchor],
  )

  return <span ref={mergedRef} data-slot="popover-anchor" {...props} />
}

export { Popover, PopoverTrigger, PopoverContent, PopoverAnchor }
