import { Button } from "@/components";

import styles from "./InitSelector.module.css";

export default function MainInitSelector() {
  return (
    <>
      <div className={styles.temp}>
        <Button>내 소비 입력하여 알아보기</Button>
      </div>
      <div className={styles.temp}>
        <Button>필요한 혜택 입력하여 간단히 알아보기</Button>
      </div>
    </>
  );
}
