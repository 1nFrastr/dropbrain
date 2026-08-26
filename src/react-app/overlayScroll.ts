import { useEffect, type SyntheticEvent, type WheelEvent } from "react";

export function canScrollY(node: HTMLElement, delta: number): boolean {
  if (node.scrollHeight <= node.clientHeight) return false;
  const style = getComputedStyle(node);
  if (!/(auto|scroll|overlay)/.test(style.overflowY)) return false;
  const { scrollTop, scrollHeight, clientHeight } = node;
  if (delta < 0) return scrollTop > 0;
  if (delta > 0) return scrollTop + clientHeight < scrollHeight - 1;
  return false;
}

export function absorbOverlayWheel(event: WheelEvent<HTMLElement>) {
  const overlay = event.currentTarget;
  let node = event.target instanceof Element ? event.target : null;
  while (node && overlay.contains(node)) {
    if (node instanceof HTMLElement && canScrollY(node, event.deltaY)) return;
    node = node.parentElement;
  }
  event.preventDefault();
}

export function blockBackdropScroll(event: SyntheticEvent) {
  event.preventDefault();
}

export function useOverlayScrollLock(active: boolean, className: string) {
  useEffect(() => {
    if (!active) return;
    document.documentElement.classList.add(className);
    return () => {
      document.documentElement.classList.remove(className);
    };
  }, [active, className]);
}
