"use client";

import { useMemo } from "react";

import { useForm, useWatch } from "react-hook-form";

import { Button, SelectableCard } from "@/components";

import { BENEFIT } from "@/constants/benfits";

import formatNumberWithComma from "@/utils/formatNumberWithComma";

import type { BenefitForm } from "@/types/benefits";
import type { CONTAINER_STEP } from "@/types/mainContainer";

import styles from "./NeedBenefit.module.css";

export default function NeedBenefitInit({
  setStep,
}: {
  setStep: React.Dispatch<React.SetStateAction<CONTAINER_STEP>>;
}) {
  const { register, control, setValue, handleSubmit, getValues } = useForm<{
    cardType: "all" | "credit" | "check";
    benefits: BenefitForm[];
  }>({
    defaultValues: {
      cardType: "all",
      benefits: [],
    },
  });

  const selectedBenefits = useWatch({ control, name: "benefits" });

  const totalPrice = useMemo(() => {
    const tP = selectedBenefits.reduce((acc, benefit) => {
      const price = benefit.price
        ? parseInt(benefit.price.replace(/,/g, ""), 10)
        : 0;
      return acc + price;
    }, 0);
    return formatNumberWithComma(tP.toString());
  }, [selectedBenefits]);

  const toggleBenefit = (name: string) => {
    const current = getValues("benefits");
    const exists = current.find((b) => b.name === name);
    if (exists) {
      setValue(
        "benefits",
        current.filter((b) => b.name !== name)
      );
    } else {
      setValue("benefits", [...current, { name, price: null }]);
    }
  };

  const updatePrice = (name: string, price: string) => {
    const current = getValues("benefits");
    setValue(
      "benefits",
      current.map((b) => (b.name === name ? { ...b, price } : b))
    );
  };

  const onSubmit = async (data: unknown) => {
    console.log(data);
    setStep("WAITING_RECOMMENDATION");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className={styles.headerSection}>
        <div className={styles.selectBox}>
          <select className={styles.select} {...register("cardType")}>
            <option value="all">전체</option>
            <option value="credit">신용</option>
            <option value="check">체크</option>
          </select>
        </div>
        <div>
          <span>총 {selectedBenefits.length} 개의 혜택</span>
          <span> | </span>
          <span>{totalPrice} 원</span>
        </div>
      </div>
      <div className={styles.sectionWrapper}>
        <span className="title4">혜택 선택하기</span>
        <div className={styles.cl_wrapper}>
          {BENEFIT.map(({ name, icon }, idx) => {
            const isSelected = selectedBenefits?.some((b) => b.name === name);
            const selectedItem = selectedBenefits?.find((b) => b.name === name);
            return (
              <SelectableCard
                key={idx}
                name={name}
                PcIcon={icon}
                selected={isSelected}
                price={selectedItem?.price}
                onSelect={() => toggleBenefit(name)}
                onPriceChange={(price: string) => updatePrice(name, price)}
              />
            );
          })}
        </div>
      </div>
      <div className={styles.submitWrapper}>
        <Button type="submit">추천 받기</Button>
      </div>
    </form>
  );
}
