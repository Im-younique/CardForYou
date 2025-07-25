"use client";

import React, { useState, useRef } from "react";

import { Repeat2, ChevronDown } from "lucide-react";

import styles from "./SelectableCard.module.css";

interface SelectableCardProps {
  name: string;
  selected?: boolean;
  onSelect?: (selected: boolean) => void;
}

const SelectableCard: React.FC<SelectableCardProps> = ({
  name,
  selected = false,
  onSelect,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const [isSelected, setIsSelected] = useState(selected);
  const [isSwitched, setIsSwitched] = useState(false);
  const [clickDisabled, setClickDisabled] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (clickDisabled) return;

    if (inputRef.current === document.activeElement) {
      e.stopPropagation();
      return;
    }

    const newSelected = !isSelected;
    setIsSelected(newSelected);

    if (!newSelected) {
      setIsSwitched(false);
    }

    if (onSelect) {
      onSelect(newSelected);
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

  return (
    <div
      className={`${styles.selectableCard} ${
        isSelected ? styles.selected : ""
      } ${isSwitched ? styles.flipped : ""}`}
      onClick={handleClick}
      onMouseDown={onMouseDown}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
    >
      {/* PC: 카드 뒤집기 애니메이션 */}
      <div className={`${styles.front} ${isSwitched ? styles.hidden : ""}`}>
        <span>{name}</span>
      </div>
      <div
        className={`${styles.cardFace} ${styles.back} ${
          isSwitched ? "" : styles.hidden
        }`}
      >
        <div className={styles.amountInputWrapper}>
          <input ref={inputRef} className={styles.amountInput} />원
        </div>
      </div>
      <div
        className={`${styles.mobileAccordion} ${
          isSwitched ? styles.expanded : ""
        }`}
      >
        <span>모바일 금액 입력</span>
      </div>
      {isSelected && (
        <div
          id="switcher"
          className={styles.switcher}
          onClick={(e) => {
            e.stopPropagation();
            setIsSwitched(!isSwitched);
            if (onSelect) onSelect(false);
          }}
        >
          <Repeat2 className={styles.icon_on_pc} />
          <ChevronDown className={styles.icon_on_mobile} />
        </div>
      )}
    </div>
  );
};

export default SelectableCard;
