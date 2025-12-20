import { Suspense } from "react";
import NewsArea from "@/components/news/NewsArea";

export default function NewsHomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NewsArea />
    </Suspense>
  );
}
