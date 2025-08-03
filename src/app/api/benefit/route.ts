// api/benefit
import OpenAI from "openai";

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const formData = await req.formData();
  const { cardType, benefits } = Object.fromEntries(formData.entries());

  // TODO: OpenAI API 호출로써 카드 혜택 추
}
