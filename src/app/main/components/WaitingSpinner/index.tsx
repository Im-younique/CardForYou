"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

import Lottie from "lottie-react";
import loadingAnimation from "../../../../../public/lottie/AiLoading.json";

import useInterval from "@/hooks/useInterval";

const loadingComments = [
  "소비 패턴을 분석하고 있습니다...",
  "돈을 아끼는 방법을 찾고 있습니다...",
  "지출을 예측하고 있습니다...",
  "지출을 분석하고 있습니다...",
  "소비 습관을 분석하고 있습니다...",
  "저도 돈을 아끼고 싶어요...",
  "부자될 수 있어요...",
  "돈 버는 카드를 만들어보세요...",
];

export default function WaitingSpinner() {
  const [loadingComment, setLoadingComment] = useState(
    loadingComments[Math.floor(Math.random() * loadingComments.length)]
  );

  const interval = useInterval(() => {
    const randomIndex = Math.floor(Math.random() * loadingComments.length);
    const comment = loadingComments[randomIndex];
    setLoadingComment(comment);
  }, 2000);

  useEffect(() => {
    interval.start();
    return () => interval.stop();
  }, []);

  return (
    <div>
      <div style={{ width: "200px", height: "200px" }}>
        <Lottie animationData={loadingAnimation} loop={true} />
      </div>
      <span>{loadingComment}</span>
    </div>
  );
}
