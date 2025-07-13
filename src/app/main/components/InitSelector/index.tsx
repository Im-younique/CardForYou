import { Button } from "@/components";

import type { CONTAINER_STEP } from "@/types/mainContainer";

import styles from "./InitSelector.module.css";

export default function InitSelector({
  setStep,
}: {
  setStep: React.Dispatch<React.SetStateAction<CONTAINER_STEP>>;
}) {
  return (
    <>
      <div className={styles.temp}>
        <Button onClick={() => setStep("CONSUMTION_INIT")}>
          내 소비 입력하여 알아보기
        </Button>
      </div>
      <div className={styles.temp}>
        <Button onClick={() => setStep("NEED_BENEFIT_INIT")}>
          필요한 혜택 입력하여 간단히 알아보기
        </Button>
      </div>
    </>
  );
}
