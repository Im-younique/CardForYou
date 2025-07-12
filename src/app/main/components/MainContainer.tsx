import styles from "./MainContainer.module.css";

export default function MainContainer(
  props: React.HtmlHTMLAttributes<HTMLDivElement>
) {
  return (
    <div className={styles.maincontainer} {...props}>
      {props.children}
    </div>
  );
}
