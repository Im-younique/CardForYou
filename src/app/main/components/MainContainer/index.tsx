"use client";

import { useState, useMemo } from "react";

import { InitSelector, ConsumtionInit, NeedBenefitInit } from "../";

import type { CONTAINER_STEP } from "@/types/mainContainer";

import styles from "./MainContainer.module.css";

export default function MainContainer(
  props: React.HtmlHTMLAttributes<HTMLDivElement>
) {
  const [step, setStep] = useState<CONTAINER_STEP>("INIT");

  const container_view = useMemo(() => {
    switch (step) {
      case "INIT":
        return <InitSelector setStep={setStep} />;
      case "CONSUMTION_INIT":
        return <ConsumtionInit />;
      case "NEED_BENEFIT_INIT":
        return <NeedBenefitInit />;
    }
  }, [step]);

  return (
    <div className={styles.maincontainer} {...props}>
      {container_view}
    </div>
  );
}
