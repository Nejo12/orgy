"use client";

import { Fragment, ReactNode } from "react";
import { Dialog, DialogPanel, DialogTitle, Transition, TransitionChild } from "@headlessui/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
  showCloseButton?: boolean;
}

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  showCloseButton = true,
}: ModalProps) {
  const sizes = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="bg-street-black/90 fixed inset-0 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <DialogPanel
                className={cn(
                  "bg-concrete-900 border-street-red w-full transform overflow-hidden border-2",
                  "p-6 text-left align-middle shadow-2xl transition-all",
                  sizes[size]
                )}
              >
                {/* Header */}
                <div className="mb-4 flex items-center justify-between">
                  {title && (
                    <DialogTitle
                      as="h3"
                      className="font-bebas text-street-white text-2xl font-bold tracking-wider uppercase"
                    >
                      {title}
                    </DialogTitle>
                  )}
                  {showCloseButton && (
                    <button
                      type="button"
                      className="text-concrete-400 hover:text-street-red ml-auto transition-colors"
                      onClick={onClose}
                    >
                      <X size={24} />
                    </button>
                  )}
                </div>

                {/* Content */}
                <div className="text-street-white">{children}</div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
