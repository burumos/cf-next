"use client";

import React, { useState } from "react";
import useSWR, { mutate } from "swr";
import dayjs from "dayjs";
import { useSearchParams, useRouter } from "next/navigation";
import { Journal as JournalType } from "@/app/types/journalTypes";
import JournalForm from "./form";

export default function Journal() {
  const initText = useParamText();
  const [input, setInput] = useState(initText);
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleDeleteMemo = async (id: number) => {
    if (!confirm("本当に削除しますか？")) return;

    await fetch("/api/journal", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    // リスト再取得
    mutate("/api/journal");

    if (editingId === id) {
      setEditingId(null);
      setInput("");
    }
  };

  const handleEditMemo = (id: number, text: string) => {
    setEditingId(id);
    setInput(text);
  };

  return (
    <main className="p-6 h-[calc(100vh-50px)] max-w-7xl mx-auto flex flex-col">
      <h1 className="text-2xl font-bold mb-4">Journal</h1>
      <div className="mb-4">
        <JournalForm
          input={input}
          setInput={setInput}
          editingId={editingId}
          setEditingId={setEditingId}
        />
      </div>
      <div
        className="border rounded flex-1"
        style={{
          overflowY: "auto",
        }}
      >
        <List
          handleEditMemo={handleEditMemo}
          handleDeleteMemo={handleDeleteMemo}
        />
      </div>
    </main>
  );
}

const useParamText = (): string => {
  const searchParams = useSearchParams();
  const router = useRouter();

  // 初回マウント時のみクエリパラメータを消す
  React.useEffect(() => {
    const paramTest = searchParams.get("t");
    if (typeof paramTest === "string") {
      router.replace("/journal");
    }
  }, [searchParams, router]);

  const paramTest = searchParams.get("t");
  return typeof paramTest === "string" ? paramTest : "";
};

type ResponseType = {
  data: {
    journalList: JournalType[];
  };
};

function List({
  handleEditMemo,
  handleDeleteMemo,
}: {
  handleEditMemo: (id: number, text: string) => void;
  handleDeleteMemo: (id: number) => void;
}) {
  const fetcher = (url: string) => fetch(url, { method: "GET" }).then((r) => r.json() as Promise<ResponseType>);
  const { data, error, isLoading } = useSWR<ResponseType, Error>(
    "/api/journal",
    fetcher
  )

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data || data.data.journalList.length === 0) return <div>No data</div>;

  const memos = data.data.journalList;
  const list = memos
    .slice()
    .map((daily) => (
      <Item
        key={daily.id}
        daily={daily}
        handleEditMemo={handleEditMemo}
        handleDeleteMemo={handleDeleteMemo}
      />
    ));
  return <ul>{list}</ul>;
}

function Item({
  daily,
  handleEditMemo,
  handleDeleteMemo,
}: {
  daily: JournalType;
  handleEditMemo: (id: number, text: string) => void;
  handleDeleteMemo: (id: number) => void;
}) {
  return (
    <li key={daily.id} className="border-b py-2 px-2">
      <div className="flex flex-col items-left gap-2 relative">
        <div className="text-sm text-gray-500">
          {toDateString(daily.created_at)}
        </div>
        <div
          className="flex-1 whitespace-pre-wrap break-words"
          style={{ wordBreak: "break-word" }}
        >
          {linkify(daily.content)}
        </div>
        <div className="flex gap-2 justify-end absolute right-0 text-sm">
          <button
            onClick={() => handleEditMemo(daily.id, daily.content)}
            className="border text-blue-500 px-1 rounded"
          >
            編集
          </button>
          <button
            onClick={() => handleDeleteMemo(daily.id)}
            className="border  text-red-500 px-1 rounded"
          >
            削除
          </button>
        </div>
      </div>
    </li>
  );
}

// URLを<a>タグに変換する関数
function linkify(text: string): React.ReactNode {
  // URL検出用の正規表現
  const urlRegex = /(https?:\/\/[^\s<>"'`]+)/g;

  // 改行も維持しつつ、URLだけリンク化
  const parts = text.split(urlRegex);

  return parts.map((part, i) => {
    if (urlRegex.test(part)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline break-all"
        >
          {part}
        </a>
      );
    }
    // 改行を維持
    return part.split("\n").map((line, j, arr) =>
      j < arr.length - 1 ? (
        <React.Fragment key={`${i}-${j}`}>
          {line}
          <br />
        </React.Fragment>
      ) : (
        line
      )
    );
  });
}

function toDateString(date: Date): string {
  return dayjs(date).format("YYYY-MM-DD HH:mm:ss");
}
