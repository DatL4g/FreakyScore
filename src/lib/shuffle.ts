export function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function prepareQuestions<T extends { options: readonly unknown[] }>(
  allQuestions: readonly T[],
  limit = 30
): T[] {
  return shuffleArray(allQuestions).slice(0, limit).map((question) => ({
    ...question,
    options: shuffleArray(question.options)
  }));
}