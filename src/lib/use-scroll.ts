import { useSyncExternalStore } from "react"

function subscribe(onScroll: () => void) {
  window.addEventListener("scroll", onScroll)
  return () => window.removeEventListener("scroll", onScroll)
}

export default function useScroll(threshold: number) {
  return useSyncExternalStore(
    subscribe,
    () => window.scrollY > threshold,
    () => false,
  )
}
