import { SaramsNotFound } from "../../core/errors/repositoryErrors/SaramsNotFound";

export function getNextItnOrder(sarams: string[]) {
  if (sarams.length === 0) throw new SaramsNotFound();

  let currentIndex = 0;

  return function (): string {
    const nextOrder = sarams[currentIndex];
    currentIndex = (currentIndex + 1) % sarams.length;
    return nextOrder;
  };
}
