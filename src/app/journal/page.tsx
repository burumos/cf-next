import { Metadata } from "next";
import Journal from "../components/journal/journal";

export const metadata: Metadata = {
  title: "journal",
};

export default function JournalPage() {
  return <Journal />;
}
