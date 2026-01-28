import React, { useRef } from "react";
import { gsap } from "gsap";
import styles from "./Button.module.less";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
  small?: boolean;
  text?: string;
};

export const Button = ({
  children,
  variant = "default",
  className,
  small,
  onClick,
  disabled,
  text,
  ...buttonProps
}: ButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current || disabled) return;

    gsap.fromTo(
      buttonRef.current,
      { scale: 1 },
      {
        scale: 0.95,
        duration: 0.12,
        ease: "power2.out",
        yoyo: true,
        repeat: 1,
      },
    );

    onClick?.(e);
  };

  return (
    <button
      ref={buttonRef}
      {...buttonProps}
      disabled={disabled}
      onClick={handleClick}
      className={[
        styles.button,
        styles[variant],
        small && styles.small,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {text ? <p>{text}</p> : children}
    </button>
  );
};
