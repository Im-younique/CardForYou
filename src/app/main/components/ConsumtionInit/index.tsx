"use client";

import { useState } from "react";

import { FileAttachBox } from "@/components";

export default function ConsumtionInit() {
  const [inputFile, setInputFile] = useState<Nullable<File>>(null);

  return (
    <div>
      <FileAttachBox setFile={setInputFile} />
      <div>엑셀 파일 양식 다운로드하기</div>
    </div>
  );
}
