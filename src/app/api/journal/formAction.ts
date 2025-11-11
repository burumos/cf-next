"use server";

import { createJournal, updateJournal } from "@/app/repositories/journalRepository";
import { journalFormSchema } from "@/app/types/journalSchemas";
import { NewJournalEntry, SaveJournalState, UpdateJournalEntry } from "@/app/types/journalTypes";

export async function saveJournal(text: string, id: number | null): Promise<SaveJournalState> {
  const parsed = journalFormSchema.safeParse({ id, text });

  if (!parsed.success) {
    console.error("saveDaily Error", parsed.error?.errors);
    return { message: "Fail save" } as SaveJournalState;
  }

  const data = parsed.data;
  console.log('saveJournal data:' + JSON.stringify(data));
  if (data.id) {
    const entry: UpdateJournalEntry = { content: data.text };
    await updateJournal(data.id, entry);
  } else {
    const entry: NewJournalEntry = { content: data.text };
    await createJournal(entry);
  }

  return { message: "Complete", id: data.id } as SaveJournalState;
}