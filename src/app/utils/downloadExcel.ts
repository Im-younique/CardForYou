const consumptionFormExcelDownload = () => {
  const downloadUrl =
    "https://vkvouiahwqs3acgk.public.blob.vercel-storage.com/%E1%84%89%E1%85%A9%E1%84%87%E1%85%B5%E1%84%82%E1%85%A2%E1%84%8B%E1%85%A7%E1%86%A8%20%E1%84%8B%E1%85%A3%E1%86%BC%E1%84%89%E1%85%B5%E1%86%A8.xlsx";

  const element = document.createElement("a");
  element.setAttribute("href", downloadUrl);
  element.setAttribute("download", "소비내역 양식.xlsx");
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};

export default consumptionFormExcelDownload;
