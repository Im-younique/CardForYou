"use client";

import { useState, useRef, useCallback } from "react";

import styles from "./fab.module.css";

export default function FileAttachBox({
  setFile,
}: {
  setFile: React.Dispatch<React.SetStateAction<Nullable<File>>>;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const [fileName, setFileName] = useState<string>("");

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleDrop = useCallback(
    (event: React.DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      if (event.dataTransfer.files.length > 0) {
        const file = event.dataTransfer.files[0];
        setFile(file);
        setFileName(file.name);
      }
    },
    [setFile, setFileName]
  );

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFile(file);
      setFileName(file.name);
    }
  };

  return (
    <div
      className={styles.fabBox}
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <span>
        {fileName !== "" ? fileName : "파일을 올려놓거나 클릭하여 첨부하기"}
      </span>
      <input
        ref={inputRef}
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileChange}
      />
    </div>
  );
}
