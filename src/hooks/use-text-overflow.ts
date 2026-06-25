'use client'

import { useState, useEffect, useRef, RefObject } from 'react'

interface UseTextOverflowOptions {
  enabled?: boolean
}

interface UseTextOverflowResult {
  ref: RefObject<HTMLElement>
  isOverflow: boolean
  scrollWidth: number
  clientWidth: number
}

/**
 * 检测文本元素是否溢出容器
 */
export function useTextOverflow(options: UseTextOverflowOptions = {}): UseTextOverflowResult {
  const { enabled = true } = options
  const ref = useRef<HTMLElement>(null)
  const [isOverflow, setIsOverflow] = useState(false)
  const [scrollWidth, setScrollWidth] = useState(0)
  const [clientWidth, setClientWidth] = useState(0)

  useEffect(() => {
    if (!enabled || !ref.current) {
      setIsOverflow(false)
      return
    }

    const element = ref.current

    const checkOverflow = () => {
      const sw = element.scrollWidth
      const cw = element.clientWidth
      setScrollWidth(sw)
      setClientWidth(cw)
      setIsOverflow(sw > cw)
    }

    checkOverflow()

    const resizeObserver = new ResizeObserver(() => {
      checkOverflow()
    })
    resizeObserver.observe(element)

    const mutationObserver = new MutationObserver(() => {
      checkOverflow()
    })
    mutationObserver.observe(element, {
      characterData: true,
      childList: true,
      subtree: true,
    })

    return () => {
      resizeObserver.disconnect()
      mutationObserver.disconnect()
    }
  }, [enabled])

  return { ref: ref as RefObject<HTMLElement>, isOverflow, scrollWidth, clientWidth }
}
