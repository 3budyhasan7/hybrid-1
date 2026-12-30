import { notFound } from "next/navigation";

// Any unknown address shows the bilingual 404 page (../not-found.tsx).
export default function UnknownPage() {
  notFound();
}
