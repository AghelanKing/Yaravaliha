"use client";

import {
  cloneElement,
  createContext,
  ReactElement,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { Button } from "../ui/button";
import { FaXmark } from "react-icons/fa6";
import { useOutSideClick } from "@/hooks/useOutsideClick";

type ModalContextType = {
  openName: string;
  close: () => void;
  open: (name: string) => void;
};

export type WindowChildProps = {
  onCloseModal?: () => void;
};

type OpenChildProps = {
  onClick?: React.MouseEventHandler;
};

type OpenProps = {
  children: ReactElement<OpenChildProps>;
  opens: string;
};

type WindowProps = {
  children: ReactElement<WindowChildProps>;
  name: string;
  width?: string;
  height?: string;
};

const ModalContext = createContext<ModalContextType | null>(null);

function useModalContext() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("Modal components must be used inside Modal");
  }

  return context;
}

export function ModalOpen({ children, opens }: OpenProps) {
  const { open } = useModalContext();

  return cloneElement(children, {
    onClick: (event) => {
      children.props.onClick?.(event);
      open(opens);
    },
  });
}

export function ModalWindow({
  children,
  name,
  width = "w-[92%] max-w-lg md:w-1/2",
  height = "h-auto max-h-[85dvh]",
}: WindowProps) {
  const { close, openName } = useModalContext();

  const ref = useOutSideClick(close);

  const isOpen = openName === name;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-1000 h-full w-full bg-foreground/20 backdrop-blur-2xl">
      <div
        ref={ref}
        className={`fixed left-1/2 top-[45%] ${width} ${height} -translate-1/2 overflow-y-auto overscroll-contain bg-background p-6 rounded-xl modal-animation max-sm:p-5`}
      >
        <Button
          variant="ghost"
          className="absolute right-3 top-3 z-10"
          onClick={close}
        >
          <FaXmark />
        </Button>

        <div>{cloneElement(children, { onCloseModal: close })}</div>
      </div>
    </div>,
    document.body,
  );
}

// cloneElement(children, { onCloseModal: close })

const Modal = ({ children }: { children: ReactNode }) => {
  const [openName, setOpenName] = useState("");

  const close = () => setOpenName("");
  const open = (name: string) => setOpenName(name);

  return (
    <ModalContext.Provider value={{ openName, close, open }}>
      {children}
    </ModalContext.Provider>
  );
};

export default Modal;
