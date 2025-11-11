import {
  deleteJournal,
  getAllJournals,
} from "@/app/repositories/journalRepository";
import { journalDeleteSchema } from "@/app/types/journalSchemas";
import { NextResponse } from "next/server";

// GET: データの取得
export async function GET() {
  const journalList = await getAllJournals();

  // 💡 改善点: NextResponse.json() を使用
  return NextResponse.json(
    { data: { journalList } },
    { status: 200 } // statusはオプション
  );
}

// DELETE: データの削除
export async function DELETE(request: Request) {
  const form = await request.json().catch(() => ({}));
  const parsed = journalDeleteSchema.safeParse(form);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid ID format" }, { status: 400 });
  }

  await deleteJournal(parsed.data.id);

  return NextResponse.json({ message: "Deleted" }, { status: 200 });
}
