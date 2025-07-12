import styles from "./button.module.css";

const Button = (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  return (
    <button
      className={`${styles.primary} ${props.className}`}
      {...props}
    ></button>
  );
};

export default Button;
