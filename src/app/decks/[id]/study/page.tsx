import Link from "next/link";
import { notFound } from "next/navigation";
import { StudySession } from "@/components/study-session";
import { getDeck, listCards } from "@/lib/data";
import { sortForStudy } from "@/lib/leitner";

export const dynamic = "force-dynamic";

export default async function StudyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  const queue = sortForStudy(await listCards(id));

  return (
    <div>
      <p>
        <Link href={`/decks/${deck.id}`}>← {deck.name}</Link>
      </p>
      <h1>Study: {deck.name}</h1>
      <StudySession deckId={deck.id} initialQueue={queue} />
    </div>
  );
}
