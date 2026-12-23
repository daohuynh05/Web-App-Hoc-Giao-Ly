"use client";

import React, { useEffect, useId, useRef } from "react";
import { TNTT_DIVISIONS, type TnttDivision } from "@tntt/core";

export function DivisionBadge({
  division,
  showAge = false,
}: {
  division: TnttDivision;
  showAge?: boolean;
}) {
  const meta = TNTT_DIVISIONS[division];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${meta.badgeBgClass} ${meta.badgeTextClass} ${meta.borderClass}`}
    >
      <span>{meta.label}</span>
      <span aria-hidden="true">·</span>
      <span className="font-normal">{ showAge ? meta.ageRange : meta.scarfColorLabel }</span>
    </span>
  );
}

/**
 * Native <dialog> tuân thủ chuẩn Modern Web Guidance:
 * - Mở bằng showModal() để trình duyệt quản lý top-layer, focus trap, Esc, inert nền.
 * - Không gắn role="dialog" hay aria-modal thừa.
 * - Hỗ trợ light-dismiss an toàn trên cả trình duyệt chưa có thuộc tính closedby.
 */
export function ModalDialog({
  open,
  onClose,
  title,
  children,
  lightDismiss = true,
  maxWidthClass = "max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  lightDismiss?: boolean;
  maxWidthClass?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);

  const isOutsideBox = (e: React.PointerEvent<HTMLDialogElement>) => {
    const el = dialogRef.current;
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...(lightDismiss ? ({ closedby: "any" } as Record<string, string>) : {})}
      onClose={() => {
        if (dialogRef.current) {
          dialogRef.current.returnValue = "";
        }
        onClose();
      }}
      onPointerDown={(e) => {
        if (!lightDismiss) return;
        pressedOutsideRef.current = isOutsideBox(e);
      }}
      onPointerUp={(e) => {
        if (!lightDismiss) return;
        if (pressedOutsideRef.current && isOutsideBox(e)) {
          dialogRef.current?.close();
        }
        pressedOutsideRef.current = false;
      }}
      className={`m-auto w-[calc(100%-2rem)] ${maxWidthClass} rounded-[24px] border border-[#DCD8E8] bg-white p-0 text-[#1C1B22] shadow-2xl`}
    >
      <div className="flex items-center justify-between border-b border-[#F1EFF9] px-6 py-4">
        <h1 id={titleId} className="text-lg font-extrabold text-[#1C1B22]">
          {title}
        </h1>
        <form method="dialog">
          <button
            type="submit"
            value="close"
            aria-label="Đóng hộp thoại"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full text-[#484553] transition hover:bg-[#F5F6FB] hover:text-[#4731A8]"
          >
            ✕
          </button>
        </form>
      </div>
      <div className="p-6">{children}</div>
    </dialog>
  );
}
