import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import styles from "./Range.module.less";

type RangeProps = {
  label: string;
  value: number;
  min?: number;
  max?: number;
  step?: number;
  onChange: (value: number) => void;
};

export const Range = ({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  onChange,
}: RangeProps) => {
  const percent = ((value - min) / (max - min)) * 100;

  const activeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeRef.current) return;

    gsap.to(activeRef.current, {
      width: `${percent}%`,
      duration: 0.25,
      ease: "power2.out",
    });
  }, [percent]);

  return (
    <div className={styles.range}>
      <div className={styles.header}>
        <span>{label}</span>
      </div>

      <div className="d-flex w-full align-items-center">
        <div className={styles.trackWrapper}>
          <div
            ref={activeRef}
            className={styles.trackActive}
            style={{ width: `${percent}%` }}
          />

          <input
            type="range"
            className={styles.input}
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
          />
        </div>
        <span className={styles.value}>{value}</span>
      </div>
    </div>
  );
};
