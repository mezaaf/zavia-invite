"use client";

import { Toast } from "@base-ui/react/toast";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/utils/cn";

export const toast = Toast.createToastManager();

function ToastList() {
  const { toasts } = Toast.useToastManager();

  return toasts.map((item) => {
    const isError = item.type === "error";
    const isSuccess = item.type === "success";
    const isWarning = item.type === "warning";

    return (
      <Toast.Root
        key={item.id}
        toast={item}
        data-slot="toast"
        className={cn(
          "pointer-events-auto relative flex w-full items-start gap-3 rounded-[8px] border p-4 shadow-none transition-all duration-150 ease-out",
          isError
            ? "border-destructive/30 bg-error-container text-on-error-container"
            : isSuccess
              ? "border-success/30 bg-secondary-container text-on-secondary-container"
              : isWarning
                ? "border-warning/30 bg-tertiary-container text-on-tertiary-container"
                : "border-outline-variant bg-surface-container-lowest text-foreground",
        )}
      >
        <div className="mt-0.5 shrink-0">
          {isError ? (
            <AlertCircle className="h-4 w-4" />
          ) : isSuccess ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <Info className="h-4 w-4" />
          )}
        </div>
        <Toast.Content className="min-w-0 flex-1 space-y-1">
          {item.title ? (
            <Toast.Title className="text-sm font-bold leading-5">
              {item.title}
            </Toast.Title>
          ) : null}
          {item.description ? (
            <Toast.Description className="text-xs leading-5 opacity-90">
              {item.description}
            </Toast.Description>
          ) : null}
          <Toast.Action className="mt-2 inline-flex text-xs font-bold underline underline-offset-4" />
        </Toast.Content>
        <Toast.Close
          aria-label="Tutup notifikasi"
          className="shrink-0 rounded-[4px] p-1 opacity-70 transition-opacity hover:opacity-100"
        >
          <X className="h-3.5 w-3.5" />
        </Toast.Close>
      </Toast.Root>
    );
  });
}

export function Toaster() {
  return (
    <Toast.Provider toastManager={toast} timeout={5000} limit={4}>
      <Toast.Portal>
        <Toast.Viewport className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2">
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}
