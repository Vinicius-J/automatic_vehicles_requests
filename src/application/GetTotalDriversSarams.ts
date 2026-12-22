export function GetTotalDriversSarams(totalRequest: number, sarams: string[]) {
  const requests = Array.from(
    { length: totalRequest },
    (_, index) => sarams[index % sarams.length],
  );
  return requests;
}
