export interface Journal {
  id: number;
  content: string;
  created_at: Date;
  updated_at: Date;
}

// 新規作成時に入力するデータ（IDとタイムスタンプはDBが設定するため除く）
export interface NewJournalEntry {
  content: string;
}

// 更新時に入力するデータ
export interface UpdateJournalEntry {
  content: string;
}

export interface SaveJournalState {
  message: string;
  id?: number | null;
}
