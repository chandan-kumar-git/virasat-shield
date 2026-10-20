import { useLayoutEffect, useRef, useState, type RefObject } from 'react'

/** Scales a fixed-width "paper" element down to fit its wrapper, and reports the scaled height. */
export function useFitScale(contentRef: RefObject<HTMLElement | null>, naturalWidth: number) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [state, setState] = useState({ scale: 1, height: 0 })

  useLayoutEffect(() => {
    const wrap = wrapRef.current
    const content = contentRef.current
    if (!wrap || !content) return
    const update = () => {
      const scale = Math.min(1, wrap.clientWidth / naturalWidth)
      setState({ scale, height: content.offsetHeight * scale })
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(wrap)
    ro.observe(content)
    return () => ro.disconnect()
  }, [contentRef, naturalWidth])

  return { wrapRef, ...state }
}
