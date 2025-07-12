import styles from "./page.module.css";

import { Header } from "@/components";
import { InitSelector, MainContainer } from "./components";

export default function Home() {
  return (
    <div className={styles.mainwrapper}>
      <Header />
      <MainContainer>
        <InitSelector />
      </MainContainer>
    </div>
  );
}
