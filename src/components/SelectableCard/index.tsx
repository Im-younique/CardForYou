"use client";

import { useState, useRef } from "react";

import { Repeat2, ChevronDown, type LucideIcon } from "lucide-react";

import formatNumberWithComma from "@/utils/formatNumberWithComma";

import styles from "./SelectableCard.module.css";

interface SelectableCardProps {
  name: string;
  PcIcon: LucideIcon;
  selected: boolean;
  price?: Nullable<string>;
  onSelect: () => void;
  onPriceChange?: (price: string) => void;
}

const SelectableCard: React.FC<SelectableCardProps> = ({
  name,
  PcIcon,
  selected = false,
  price = "",
  onSelect,
  onPriceChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [isSwitched, setIsSwitched] = useState(false);
  const [clickDisabled, setClickDisabled] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (clickDisabled) return;

    if (inputRef.current === document.activeElement) {
      e.stopPropagation();
      return;
    }

    onSelect();

    if (!selected) {
      setIsSwitched(false);
    }
  };

  const onMouseDown = (e: React.MouseEvent) => {
    e.stopPropagation();

    if (inputRef.current === document.activeElement) {
      setClickDisabled(true);
      setTimeout(() => {
        setClickDisabled(false);
      }, 300); // 300ms 후에 클릭 가능하도록 설정
    }
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let changedValue = e.target.value.replace(/,/g, ""); // 콤마 제거
    if (parseInt(changedValue) > 9999999999) {
      changedValue = "9999999999";
    }
    const rawValue = changedValue.replace(/,/g, ""); // 사용자가 입력한 숫자 문자열
    if (!/^\d*$/.test(rawValue)) return; // 숫자 외 입력 방지
    const formatted = formatNumberWithComma(rawValue);

    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    onPriceChange && onPriceChange(formatted);
  };

  return (
    <div
      className={`${styles.selectableCard} ${selected ? styles.selected : ""} ${
        isSwitched ? styles.flipped : ""
      }`}
      onClick={handleClick}
      onMouseDown={onMouseDown}
      role="button"
      tabIndex={0}
    >
      {/* PC: 카드 뒤집기 애니메이션 */}
      <div className={`${styles.front} ${isSwitched ? styles.hidden : ""}`}>
        <span>{name}</span>
        <div className={`${styles.pictogram} ${styles.icon_on_pc}`}>
          <PcIcon width={36} height={36} />
        </div>
      </div>
      <div
        className={`${styles.cardFace} ${styles.back} ${
          isSwitched ? "" : styles.hidden
        }`}
      >
        <div className={styles.amountInputWrapper}>
          <input
            ref={inputRef}
            className={styles.amountInput}
            value={price ?? ""}
            onChange={onInputChange}
          />
          원
        </div>
      </div>
      <div
        className={`${styles.mobileAccordion} ${
          isSwitched ? styles.expanded : ""
        }`}
      >
        <span>모바일 금액 입력</span>
      </div>
      <div
        id="switcher"
        className={`${selected ? styles.switcher : styles.hiddenSwitcher}`}
        onClick={(e) => {
          e.stopPropagation();
          if (!selected) return;
          setIsSwitched(!isSwitched);
        }}
      >
        <Repeat2 className={styles.icon_on_pc} />
        <ChevronDown className={styles.icon_on_mobile} />
      </div>
    </div>
  );
};

export default SelectableCard;
