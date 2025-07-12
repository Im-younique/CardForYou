import styles from "./Header.module.css";

const Header = () => {
  return (
    <div className={styles.header}>
      <h2>CardForyou</h2>
      <pre>내 소비습관에 딱 맞는 카드를 알아보자</pre>
    </div>
  );
};

export default Header;
