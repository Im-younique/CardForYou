import fs from "fs";
import path from "path";
import { OpenAI } from "openai";
import { parse } from "csv-parse/sync";
import * as dotenv from "dotenv";

dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const csvPath = path.join(process.cwd(), "data", "card_data.csv");
const tempPath = path.join(process.cwd(), "data", "embeddedCards.tmp.json");
const finalPath = path.join(process.cwd(), "data", "embeddedCards.json");

export type CardRow = {
  name: string;
  corp: string;
  detail_url: string;
  type: "신용카드" | "체크카드";
  fee: string;
  before_month: string;
  benefits: string;
};

function splitIntoChunks(text: string): string[] {
  return text
    .split(/\n|\. /)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && s.length <= 8192);
}

async function embedTexts(texts: string[]): Promise<number[][]> {
  const vectors: number[][] = [];
  for (const text of texts) {
    try {
      const res = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: text,
      });
      vectors.push(res.data[0].embedding);
    } catch (err) {
      console.warn("❌ 임베딩 실패:", text.slice(0, 50), err);
    }
  }
  return vectors;
}

function averageVector(vectors: number[][]): number[] {
  const dim = vectors[0].length;
  const sum = new Array(dim).fill(0);
  for (const vec of vectors) {
    for (let i = 0; i < dim; i++) {
      sum[i] += vec[i];
    }
  }
  return sum.map((val) => val / vectors.length);
}

async function main() {
  const csvContent = fs.readFileSync(csvPath, "utf-8");
  const records: CardRow[] = parse(csvContent, {
    columns: true,
    skip_empty_lines: true,
  });

  const processed: Record<string, boolean> = {};
  let result: unknown[] = [];

  if (fs.existsSync(tempPath)) {
    const prev = JSON.parse(fs.readFileSync(tempPath, "utf-8"));
    result = prev;
    for (const r of prev) {
      processed[r.name] = true;
    }
    console.log(`🔁 중간 저장된 카드 ${prev.length}개 불러옴`);
  }

  for (const row of records) {
    if (processed[row.name]) continue;

    const benefits = row.benefits;
    if (!benefits) continue;

    const chunks = splitIntoChunks(benefits);
    const vectors = await embedTexts(chunks);

    if (vectors.length === 0) {
      console.warn(`🚫 [${row.name}] 모든 benefits 임베딩 실패`);
      continue;
    }

    const embedding = averageVector(vectors);

    const card = {
      name: row.name,
      corp: row.corp,
      detail_url: row.detail_url,
      card_type: row.type,
      fee: row.fee,
      monthly_requirement:
        parseInt(row.before_month.replace(/[^0-9]/g, "")) || 0,
      benefits,
      embedding,
    };

    result.push(card);
    fs.writeFileSync(tempPath, JSON.stringify(result, null, 2));
    console.log(`✅ 저장됨: ${row.name}`);
  }

  fs.writeFileSync(finalPath, JSON.stringify(result, null, 2));
  fs.unlinkSync(tempPath);
  console.log("🎉 모든 카드 임베딩 완료! 결과 저장됨:", finalPath);
}

main();
