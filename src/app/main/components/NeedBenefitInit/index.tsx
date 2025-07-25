import { Button, SelectableCard } from "@/components";

import { BENEFIT } from "@/constants/benfits";

import styles from "./NeedBenefit.module.css";

export default function NeedBenefitInit() {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div>
      <form onSubmit={onSubmit}>
        <div className={styles.sectionWrapper}>
          <span className="title4">카드 종류 선택</span>
          <div>
            <span>all</span>
            <span>신용</span>
            <span>체크</span>
          </div>
        </div>
        <div className={styles.sectionWrapper}>
          <span className="title4">혜택 선택하기</span>
          <div className={styles.cl_wrapper}>
            {BENEFIT.map((value, idx) => (
              <SelectableCard key={idx} name={value} />
            ))}
          </div>
        </div>
        <div className={styles.submitWrapper}>
          <Button type="submit">추천 받기</Button>
        </div>
      </form>
    </div>
  );
}
