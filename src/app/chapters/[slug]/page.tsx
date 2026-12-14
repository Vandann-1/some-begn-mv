import React from "react";
import { notFound } from "next/navigation";
import { CHAPTERS, getChapterBySlug } from "@/data/chapters";
import { ChapterShell } from "@/components/chapters/ChapterShell";
import { Chapter01HeartGate } from "@/components/chapters/Chapter01HeartGate";
import { Chapter02Timeline } from "@/components/chapters/Chapter02Timeline";
import { Chapter03Understand } from "@/components/chapters/Chapter03Understand";
import { Chapter04Accountability } from "@/components/chapters/Chapter04Accountability";
import { Chapter05Tears } from "@/components/chapters/Chapter05Tears";
import { Chapter06TeriHarBaat } from "@/components/chapters/Chapter06TeriHarBaat";
import { Chapter07Deserved } from "@/components/chapters/Chapter07Deserved";
import { Chapter08Promises } from "@/components/chapters/Chapter08Promises";
import { Chapter09Becoming } from "@/components/chapters/Chapter09Becoming";
import { Chapter10Apology } from "@/components/chapters/Chapter10Apology";
import { Chapter11OpenWhen } from "@/components/chapters/Chapter11OpenWhen";
import { Chapter12Universe } from "@/components/chapters/Chapter12Universe";
import { Chapter13Anniversary } from "@/components/chapters/Chapter13Anniversary";

export function generateStaticParams() {
  return CHAPTERS.map((c) => ({
    slug: c.slug,
  }));
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const chapter = getChapterBySlug(slug);

  if (!chapter) {
    notFound();
  }

  const renderChapterBody = () => {
    switch (chapter.number) {
      case 1:
        return <Chapter01HeartGate />;
      case 2:
        return <Chapter02Timeline />;
      case 3:
        return <Chapter03Understand />;
      case 4:
        return <Chapter04Accountability />;
      case 5:
        return <Chapter05Tears />;
      case 6:
        return <Chapter06TeriHarBaat />;
      case 7:
        return <Chapter07Deserved />;
      case 8:
        return <Chapter08Promises />;
      case 9:
        return <Chapter09Becoming />;
      case 10:
        return <Chapter10Apology />;
      case 11:
        return <Chapter11OpenWhen />;
      case 12:
        return <Chapter12Universe />;
      case 13:
        return <Chapter13Anniversary />;
      default:
        return null;
    }
  };

  return <ChapterShell chapter={chapter}>{renderChapterBody()}</ChapterShell>;
}
