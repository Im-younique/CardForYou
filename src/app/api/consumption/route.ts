// api/consumption

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (file.size === 0) {
    return NextResponse.json(
      { error: "파일이 없습니다 (파일 크기 0)" },
      { status: 400 }
    );
  }

  console.log(file);

  // OpenAI 내 파일 분석 요청
  return NextResponse.json({ result: "success" });
}
