import type { Tender } from "../schema";
import { TenderCard } from "./tender-card";

export function TenderCardList({ tenders }: { tenders: Tender[] }) {
  return (
    <ul className="space-y-3">
      {tenders.map((tender) => (
        <li key={tender.id}>
          <TenderCard tender={tender} />
        </li>
      ))}
    </ul>
  );
}
