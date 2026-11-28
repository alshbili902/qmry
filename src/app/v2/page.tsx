import type { Metadata } from "next";
import { QamariV2Shell } from "@/v2/components/QamariV2Shell";

export const metadata: Metadata = {
  title: "إلى قمري — الإصدار الثاني | QAMARI V2",
  description:
    "النسخة المُعاد بناؤها بالكامل من عالم قمري بتجارب فنية وتفاعلية فريدة لكل مرحلة.",
};

export default function QamariV2Page() {
  return <QamariV2Shell />;
}
