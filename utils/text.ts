export function truncateSentences(text: string, limit: number) {
  let words = text.split(' ');
  return words.slice(0, limit).join(' ');
}
