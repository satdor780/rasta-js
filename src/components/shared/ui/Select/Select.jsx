import { useEffect, useRef, useState } from "react";
import styles from "./Select.module.less";
import { gsap } from "gsap";
import ArrowBase from "@/assets/icons/arrow-base.svg?react";

export type SelectOption<T extends string | number> = {
  value: T;
  label: string;
};

type SelectProps<T extends string | number> = {
  value?: T;
  placeholder?: string;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
};

export function Select<T extends string | number>({
  value,
  placeholder = "Выберите",
  options,
  onChange,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);

  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!listRef.current) return;

    if (open) {
      gsap.fromTo(
        listRef.current,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
      );
    }
  }, [open]);

  return (
    <div className={styles.select}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((v) => !v)}
      >
        <span>{selected?.label ?? placeholder}</span>
        <span className={styles.arrow}>
          <ArrowBase />
        </span>
      </button>

      {open && (
        <ul className={styles.dropdown} ref={listRef}>
          {options.map((opt) => (
            <li
              key={opt.value}
              className={styles.option}
              onClick={() => {
                onChange(opt.value);
                setOpen(false);
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
