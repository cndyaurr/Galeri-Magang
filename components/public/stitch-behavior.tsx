"use client";

import { useEffect, useRef } from "react";

const loaders = {
  program: () => import("@/lib/stitch/program"),
  lowongan: () => import("@/lib/stitch/lowongan"),
  event: () => import("@/lib/stitch/event"),
  faq: () => import("@/lib/stitch/faq"),
  login: () => import("@/lib/stitch/login"),
  register: () => import("@/lib/stitch/register"),
  forgot: () => import("@/lib/stitch/forgot"),
};

/** Menyalakan interaksi (filter, modal, accordion, form) untuk markup dari desain. */
export function StitchBehavior({
  script,
  children,
}: {
  script?: keyof typeof loaders;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let cancelled = false;

    if (script && !root.dataset.ready) {
      loaders[script]().then((mod) => {
        if (cancelled || root.dataset.ready) return;
        root.dataset.ready = "true";
        mod.default();
      });
    }

    function handleClick(event: MouseEvent) {
      const el = (event.target as Element).closest<HTMLElement>(
        "[data-modal-open],[data-modal-close],[data-faq-toggle],[data-alert]",
      );
      if (!el) return;
      const { modalOpen, modalClose, alert: message } = el.dataset;

      if (modalOpen) document.getElementById(modalOpen)?.classList.remove("hidden");
      if (modalClose) document.getElementById(modalClose)?.classList.add("hidden");
      if (message) {
        event.preventDefault();
        window.alert(message);
      }
      if (el.hasAttribute("data-faq-toggle")) {
        const answer = el.closest(".faq-item")?.querySelector(".faq-answer");
        const wasHidden = answer?.classList.contains("hidden");
        root!.querySelectorAll(".faq-answer").forEach((n) => n.classList.add("hidden"));
        root!.querySelectorAll(".icon-arrow").forEach((n) => n.classList.remove("rotate-180"));
        if (wasHidden) {
          answer?.classList.remove("hidden");
          el.querySelector(".icon-arrow")?.classList.add("rotate-180");
        }
      }
    }

    root.addEventListener("click", handleClick);
    return () => {
      cancelled = true;
      root.removeEventListener("click", handleClick);
    };
  }, [script]);

  return <div ref={ref}>{children}</div>;
}
