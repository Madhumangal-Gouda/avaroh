"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const GAP = 6;
const MAX_LIST_HEIGHT = 260;
const VIEWPORT_PAD = 8;

function valuesMatch(a, b) {
  return String(a) === String(b);
}

/**
 * @param {{
 *   value: string | number;
 *   onChange: (value: string | number) => void;
 *   options: { value: string | number; label: string; disabled?: boolean }[];
 *   disabled?: boolean;
 *   className?: string;
 *   id?: string;
 *   placeholder?: string;
 *   "aria-label"?: string;
 * }} props
 */
export default function CustomSelect({
  value,
  onChange,
  options = [],
  disabled = false,
  className = "",
  id: idProp,
  placeholder = "Select…",
  "aria-label": ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(-1);
  const [coords, setCoords] = useState(null);
  const [mounted, setMounted] = useState(false);

  const generatedId = useId();
  const id = idProp || generatedId;
  const listboxId = `${id}-listbox`;

  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);

  const selected = options.find((o) => valuesMatch(o.value, value));
  const enabledOptions = options.filter((o) => !o.disabled);
  const displayLabel = selected?.label ?? placeholder;

  const updateCoords = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_PAD;
    const spaceAbove = rect.top - VIEWPORT_PAD;
    const openUp = spaceBelow < 160 && spaceAbove > spaceBelow;
    const maxHeight = Math.min(
      MAX_LIST_HEIGHT,
      openUp ? spaceAbove - GAP : spaceBelow - GAP
    );

    setCoords({
      left: Math.max(VIEWPORT_PAD, Math.min(rect.left, window.innerWidth - rect.width - VIEWPORT_PAD)),
      width: rect.width,
      maxHeight: Math.max(120, maxHeight),
      top: openUp ? undefined : rect.bottom + GAP,
      bottom: openUp ? window.innerHeight - rect.top + GAP : undefined,
    });
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setHighlightIndex(-1);
  }, []);

  const selectOption = useCallback(
    (option) => {
      if (option.disabled) return;
      onChange?.(option.value);
      close();
      triggerRef.current?.focus();
    },
    [onChange, close]
  );

  const openList = useCallback(() => {
    if (disabled) return;
    setOpen(true);
    const idx = enabledOptions.findIndex((o) => valuesMatch(o.value, value));
    setHighlightIndex(idx >= 0 ? idx : 0);
  }, [disabled, enabledOptions, value]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    updateCoords();
    const onScrollOrResize = () => updateCoords();
    window.addEventListener("resize", onScrollOrResize);
    window.addEventListener("scroll", onScrollOrResize, true);
    return () => {
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("scroll", onScrollOrResize, true);
    };
  }, [open, updateCoords]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (e) => {
      const t = e.target;
      if (rootRef.current?.contains(t) || listRef.current?.contains(t)) return;
      close();
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [open, close]);

  useEffect(() => {
    if (!open || highlightIndex < 0) return;
    listRef.current
      ?.querySelector(`[data-index="${highlightIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [open, highlightIndex]);

  const onTriggerKeyDown = (e) => {
    if (disabled) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (open) close();
      else openList();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) openList();
      else setHighlightIndex((i) => Math.min(i + 1, enabledOptions.length - 1));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) openList();
      else setHighlightIndex((i) => Math.max(i - 1, 0));
      return;
    }
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  const onListKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
      triggerRef.current?.focus();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightIndex((i) => Math.min(i + 1, enabledOptions.length - 1));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightIndex((i) => Math.max(i - 1, 0));
      return;
    }
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const opt = enabledOptions[highlightIndex];
      if (opt) selectOption(opt);
    }
  };

  const listPortal =
    open &&
    mounted &&
    coords &&
    createPortal(
      <ul
        ref={listRef}
        id={listboxId}
        role="listbox"
        className="custom-select-list"
        style={{
          left: coords.left,
          width: coords.width,
          maxHeight: coords.maxHeight,
          top: coords.top,
          bottom: coords.bottom,
        }}
        onKeyDown={onListKeyDown}
      >
        {options.map((option, index) => {
          const enabledIndex = enabledOptions.indexOf(option);
          const isSelected = valuesMatch(option.value, value);
          const isHighlighted = enabledIndex === highlightIndex;
          return (
            <li
              key={`${option.value}-${index}`}
              role="option"
              aria-selected={isSelected}
              data-index={enabledIndex}
              className={[
                "custom-select-option",
                isSelected ? "is-selected" : "",
                isHighlighted ? "is-highlighted" : "",
                option.disabled ? "is-disabled" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onMouseEnter={() => {
                if (!option.disabled && enabledIndex >= 0) setHighlightIndex(enabledIndex);
              }}
              onClick={() => selectOption(option)}
            >
              {option.label}
            </li>
          );
        })}
      </ul>,
      document.body
    );

  return (
    <div
      ref={rootRef}
      className={`custom-select ${disabled ? "is-disabled" : ""} ${open ? "is-open" : ""} ${className}`.trim()}
    >
      <button
        ref={triggerRef}
        type="button"
        id={id}
        className="custom-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        disabled={disabled}
        onClick={() => (open ? close() : openList())}
        onKeyDown={onTriggerKeyDown}
      >
        <span className={`custom-select-value ${selected ? "" : "is-placeholder"}`}>{displayLabel}</span>
        <span className="custom-select-chevron" aria-hidden="true" />
      </button>
      {listPortal}
    </div>
  );
}
