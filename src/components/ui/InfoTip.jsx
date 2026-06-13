"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const PANEL_WIDTH = 280;
const VIEWPORT_PAD = 12;
const GAP = 8;

/**
 * Compact (i) icon — tooltip positions within viewport (hover + tap).
 */
export default function InfoTip({ label, children }) {
  const [pinned, setPinned] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [coords, setCoords] = useState(null);
  const [mounted, setMounted] = useState(false);
  const tipId = useId();
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const panelRef = useRef(null);
  const hideTimerRef = useRef(null);

  const visible = pinned || hovering;

  useEffect(() => {
    setMounted(true);
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const panel = panelRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const panelHeight = panel?.offsetHeight ?? 100;
    const panelWidth = Math.min(PANEL_WIDTH, window.innerWidth - VIEWPORT_PAD * 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let top = rect.bottom + GAP;
    let placement = "bottom";

    if (top + panelHeight > vh - VIEWPORT_PAD && rect.top - GAP - panelHeight >= VIEWPORT_PAD) {
      top = rect.top - GAP - panelHeight;
      placement = "top";
    } else if (top + panelHeight > vh - VIEWPORT_PAD) {
      top = Math.max(VIEWPORT_PAD, vh - VIEWPORT_PAD - panelHeight);
    }

    let left = rect.left + rect.width / 2 - panelWidth / 2;
    left = Math.max(VIEWPORT_PAD, Math.min(left, vw - VIEWPORT_PAD - panelWidth));

    setCoords({ top, left, width: panelWidth, placement });
  }, []);

  useLayoutEffect(() => {
    if (!visible) {
      setCoords(null);
      return undefined;
    }

    updatePosition();

    const panel = panelRef.current;
    if (!panel) return undefined;

    const ro = new ResizeObserver(updatePosition);
    ro.observe(panel);

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [visible, updatePosition, children]);

  useEffect(() => {
    if (!pinned) return undefined;
    const onPointerDown = (e) => {
      if (rootRef.current?.contains(e.target) || panelRef.current?.contains(e.target)) return;
      setPinned(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setPinned(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [pinned]);

  const cancelHide = () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  };

  const scheduleHide = () => {
    cancelHide();
    hideTimerRef.current = setTimeout(() => setHovering(false), 120);
  };

  const showHover = () => {
    cancelHide();
    setHovering(true);
  };

  const panel =
    mounted && visible ? (
      <span
        id={tipId}
        ref={panelRef}
        role="tooltip"
        className={`info-tip-panel info-tip-panel-fixed${coords ? ` info-tip-panel-${coords.placement}` : ""}`}
        style={{
          top: coords?.top ?? -9999,
          left: coords?.left ?? VIEWPORT_PAD,
          width: coords?.width ?? Math.min(PANEL_WIDTH, window.innerWidth - VIEWPORT_PAD * 2),
          visibility: coords ? "visible" : "hidden",
        }}
        onMouseEnter={showHover}
        onMouseLeave={scheduleHide}
      >
        {children}
      </span>
    ) : null;

  return (
    <>
      <span
        className={`info-tip ${pinned ? "open" : ""}`}
        ref={rootRef}
        onMouseEnter={showHover}
        onMouseLeave={scheduleHide}
      >
        <button
          ref={triggerRef}
          type="button"
          className="info-tip-trigger"
          aria-label={label}
          aria-expanded={visible}
          aria-describedby={visible ? tipId : undefined}
          onClick={() => setPinned((v) => !v)}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
            <path d="M12 11v6M12 7h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </span>
      {mounted && panel ? createPortal(panel, document.body) : null}
    </>
  );
}
