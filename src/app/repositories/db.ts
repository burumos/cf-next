import { getCloudflareContext } from "@opennextjs/cloudflare";
import { D1Param, Env } from "../types/dbTypes";



function getDb(): D1Database {
  const env = getCloudflareContext().env as Env;
  return env.cf_next;
}


/**
 * SELECTクエリを実行し、レコードの配列を返す (D1 prepare().all() に相当)
 */
export async function dbExec<T = Record<string, unknown>>(
  query: string,
  params?: D1Param[]
): Promise<D1Result<T>> {
  const db = getDb();

  return await db
    .prepare(query)
    .bind(...(params || []))
    .all<T>();
}

/**
 * INSERT/UPDATE/DELETEクエリを実行し、メタデータ (changes, last_row_id) を返す (D1 prepare().run() に相当)
 */
export async function dbRun(
  query: string,
  params?: D1Param[]
): Promise<D1Result<Record<string, unknown>>> {
  const db = getDb();

  return await db
    .prepare(query)
    .bind(...(params || []))
    .run();
}
