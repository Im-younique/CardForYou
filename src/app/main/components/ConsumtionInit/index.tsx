"use client";

import axios from "axios";
import { FileAttachBox, Button } from "@/components";

import consumptionFormExcelDownload from "@/app/utils/downloadExcel";

import type { CONTAINER_STEP } from "@/types/mainContainer";

import styles from "./ConsumtionInit.module.css";

export default function ConsumtionInit({
  setStep,
}: {
  setStep: React.Dispatch<React.SetStateAction<CONTAINER_STEP>>;
}) {
  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const response = await axios.post("/api/consumption", formData);

    console.log(response);

    setStep("WAITING_RECOMMENDATION");
  };

  return (
    <form onSubmit={onSubmit}>
      <div>
        <div className={`${styles.fab_header}`}>
          <span className="caption">
            월간 소비내역 엑셀파일을 작성하여 올려주세요
          </span>
          <Button
            size="small"
            type="button"
            onClick={consumptionFormExcelDownload}
          >
            소비내역 양식
          </Button>
        </div>
        <FileAttachBox />
        <div className={`${styles.submit_area}`}>
          <Button size="medium" type="submit" style={{ marginLeft: "auto" }}>
            추천 받기
          </Button>
        </div>
      </div>
    </form>
  );
}
