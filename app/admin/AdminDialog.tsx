"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";

interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}

interface PromptOptions {
  title: string;
  message?: string;
  placeholder?: string;
  defaultValue?: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

interface NotifyOptions {
  title: string;
  message: string;
  tone?: "error" | "info" | "success";
  buttonLabel?: string;
}

type ActiveDialog =
  | ({ kind: "confirm"; resolve: (val: boolean) => void } & ConfirmOptions)
  | ({ kind: "prompt"; resolve: (val: string | null) => void } & PromptOptions)
  | ({ kind: "notify"; resolve: () => void } & NotifyOptions);

interface AdminDialogContextValue {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
  prompt: (options: PromptOptions) => Promise<string | null>;
  notify: (options: NotifyOptions) => Promise<void>;
}

const AdminDialogContext = createContext<AdminDialogContextValue | null>(null);

export function AdminDialogProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<ActiveDialog | null>(null);
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const confirm = useCallback((options: ConfirmOptions) => {
    return new Promise<boolean>((resolve) => {
      setDialog({ kind: "confirm", ...options, resolve });
    });
  }, []);

  const prompt = useCallback((options: PromptOptions) => {
    return new Promise<string | null>((resolve) => {
      setInputValue(options.defaultValue ?? "");
      setDialog({ kind: "prompt", ...options, resolve });
    });
  }, []);

  const notify = useCallback((options: NotifyOptions) => {
    return new Promise<void>((resolve) => {
      setDialog({ kind: "notify", ...options, resolve });
    });
  }, []);

  const closeCancel = useCallback(() => {
    setDialog((current) => {
      if (!current) return null;
      if (current.kind === "confirm") current.resolve(false);
      else if (current.kind === "prompt") current.resolve(null);
      else current.resolve();
      return null;
    });
  }, []);

  useEffect(() => {
    if (!dialog) return;
    if (dialog.kind === "prompt") {
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeCancel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [dialog, closeCancel]);

  const handleConfirm = () => {
    if (!dialog) return;
    if (dialog.kind === "confirm") {
      dialog.resolve(true);
    } else if (dialog.kind === "notify") {
      dialog.resolve();
    }
    setDialog(null);
  };

  const handlePromptSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!dialog || dialog.kind !== "prompt") return;
    dialog.resolve(inputValue);
    setDialog(null);
  };

  return (
    <AdminDialogContext.Provider value={{ confirm, prompt, notify }}>
      {children}

      {dialog && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCancel();
          }}
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.28)]">
            {/* Obsidian DNC Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-[#141619] px-5 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <span
                  className={`h-2 w-2 rounded-full ${
                    dialog.kind === "confirm" && dialog.destructive
                      ? "bg-red-500"
                      : dialog.kind === "notify" && dialog.tone === "error"
                        ? "bg-red-500"
                        : dialog.kind === "notify" && dialog.tone === "success"
                          ? "bg-emerald-400"
                          : "bg-[#DC4A20]"
                  }`}
                />
                <h3 className="text-xs font-semibold tracking-[0.1em] text-white uppercase">
                  {dialog.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeCancel}
                aria-label="Close modal"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={14} strokeWidth={2} />
              </button>
            </div>

            {/* Body */}
            {dialog.kind === "prompt" ? (
              <form onSubmit={handlePromptSubmit} className="space-y-4 p-6">
                {dialog.message && (
                  <p className="text-sm leading-relaxed text-slate-600">
                    {dialog.message}
                  </p>
                )}
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={dialog.placeholder || "Enter value..."}
                  className="w-full rounded-xl border border-slate-200 bg-[#F9F8F6] px-4 py-3 text-sm text-slate-950 placeholder:text-slate-400 focus:border-[#DC4A20] focus:bg-white focus:outline-none"
                />
                <div className="flex items-center justify-end gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={closeCancel}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold tracking-[0.06em] text-slate-600 uppercase transition hover:border-slate-950 hover:text-slate-950"
                  >
                    {dialog.cancelLabel || "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-lg bg-[#DC4A20] px-4 py-2 text-xs font-semibold tracking-[0.06em] text-white uppercase transition hover:bg-[#C63F18]"
                  >
                    {dialog.confirmLabel || "Confirm"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-5 p-6">
                <p className="text-sm leading-relaxed text-slate-700">
                  {dialog.message}
                </p>
                <div className="flex items-center justify-end gap-2.5">
                  {dialog.kind === "confirm" && (
                    <button
                      type="button"
                      onClick={closeCancel}
                      className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold tracking-[0.06em] text-slate-600 uppercase transition hover:border-slate-950 hover:text-slate-950"
                    >
                      {dialog.cancelLabel || "Cancel"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleConfirm}
                    className={`cursor-pointer rounded-lg px-4 py-2 text-xs font-semibold tracking-[0.06em] text-white uppercase transition ${
                      dialog.kind === "confirm" && dialog.destructive
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-[#DC4A20] hover:bg-[#C63F18]"
                    }`}
                  >
                    {dialog.kind === "confirm"
                      ? dialog.confirmLabel || "Confirm"
                      : dialog.buttonLabel || "Okay"}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </AdminDialogContext.Provider>
  );
}

export function useAdminDialog() {
  const ctx = useContext(AdminDialogContext);
  if (!ctx) {
    throw new Error("useAdminDialog must be used inside AdminDialogProvider");
  }
  return ctx;
}
