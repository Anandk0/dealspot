import type { Metadata } from "next";
import DeleteAccountInfo from "@/components/DeleteAccountInfo";

export const metadata: Metadata = {
  title: "Delete account | ಖಾತೆ ಅಳಿಸಿ - Dealspot Connect",
  description:
    "How to delete your Dealspot Connect account and data, what is deleted, what is kept and for how long. ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಅಳಿಸುವುದು ಹೇಗೆ.",
};

export default function DeleteAccountPage() {
  return <DeleteAccountInfo />;
}
