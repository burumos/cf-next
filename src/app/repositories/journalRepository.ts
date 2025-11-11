import {
  Journal,
  NewJournalEntry,
  UpdateJournalEntry,
} from "../types/journalTypes";
import { dbExec, dbRun } from "./db";

/**
 * C (Create) - 新しいジャーナルエントリを作成
 * @param entry 新規作成するジャーナルの内容
 * @returns 作成されたジャーナルのID
 */
export async function createJournal(entry: NewJournalEntry): Promise<number> {
  const now = new Date().toISOString();

  const result = await dbRun(
    `INSERT INTO journals (content, created_at, updated_at)
         VALUES (?, ?, ?)`,
    [entry.content, now, now]
  );
  console.log("createJournal result:", result, entry.content);

  // D1の run() メソッドは last_row_id を返します
  return result.meta.last_row_id!;
}

/**
 * R (Read) - IDに基づいて単一のジャーナルエントリを取得
 * @param id 取得するジャーナルのID
 * @returns 該当するジャーナルエントリ、見つからない場合はnull
 */
export async function getJournalById(id: number): Promise<Journal | null> {
  const result = await dbExec<Journal>(
    `SELECT id, content, created_at, updated_at FROM journals WHERE id = ?`,
    [id]
  );

  if (result.results && result.results.length > 0) {
    return result.results[0];
  }

  return null;
}

/**
 * R (Read) - 全てのジャーナルエントリを取得
 * @returns 全てのジャーナルエントリの配列
 */
export async function getAllJournals(): Promise<Journal[]> {
  const result = await dbExec<Journal>(
    `SELECT id, content, created_at, updated_at FROM journals ORDER BY created_at DESC`
  );

  return result.results || [];
}

/**
 * U (Update) - IDに基づいてジャーナルエントリを更新
 * @param id 更新するジャーナルのID
 * @param updateData 更新するデータ
 * @returns 更新された行数
 */
export async function updateJournal(
  id: number,
  updateData: UpdateJournalEntry
): Promise<number> {
  const now = new Date().toISOString();

  const result = await dbRun(
    `UPDATE journals SET content = ?, updated_at = ? WHERE id = ?`,
    [updateData.content, now, id]
  );

  console.log("updateJournal result:" + JSON.stringify({result, content: updateData.content}));
  // D1Result.meta.changesから変更された行数を取得
  return result.meta.changes || 0;
}

/**
 * D (Delete) - IDに基づいてジャーナルエントリを削除
 * @param id 削除するジャーナルのID
 * @returns 削除された行数
 */
export async function deleteJournal(id: number): Promise<number> {
  const result = await dbRun(`DELETE FROM journals WHERE id = ?`, [id]);

  // D1Result.meta.changesから削除された行数を取得
  return result.meta.changes || 0;
}
