import { useEffect, useRef } from "react";

export function useOutSideClick(close: () => void, listenCapturing = true) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target;

      if (
        ref.current &&
        target instanceof Node &&
        !ref.current.contains(target)
      ) {
        close();
      }
    }

    document.addEventListener("click", handleClick, listenCapturing);

    return () => {
      document.removeEventListener("click", handleClick, listenCapturing);
    };
  }, [close, listenCapturing]);

  return ref;
}
