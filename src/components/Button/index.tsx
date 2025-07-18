"use client";

import { useMemo } from "react";

import styles from "./button.module.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "small" | "medium" | "large";
}

const Button = ({ size = "medium", ...props }: ButtonProps) => {
  const sizeStyle = useMemo(() => {
    switch (size) {
      case "small":
        return styles.small;
      case "medium":
        return styles.medium;
      case "large":
        return styles.large;
      default:
        return "";
    }
  }, [size]);

  return (
    <button
      className={`${styles.primary} ${props.className} ${sizeStyle}`}
      {...props}
    />
  );
};

export default Button;
