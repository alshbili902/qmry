import type { Metadata } from "next";
import { UniverseDirectoryClient } from "@/components/universe/UniverseDirectoryClient";

export const metadata: Metadata = {
  title: "أطلس عالم قمري | ٢٠ عالماً و ١٠٠٠ تجربة تفاعلية",
  description:
    "استكشفي ٢٠ عالماً رومانسياً و ١٠٠٠ تجربة تفاعلية فريدة صُنعت لقمري بين الرسائل، الحكايات، الكوكبات، الحدائق، القصائد، والأمنيات.",
};

export default function UniversePage() {
  return <UniverseDirectoryClient />;
}
