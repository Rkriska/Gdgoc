// Utility function untuk memotong teks menjadi maksimal kata tertentu
export function truncateWords(text: string, maxWords: number = 50): string {
  if (!text) return "";

  const words = text.trim().split(/\s+/);

  if (words.length <= maxWords) {
    return text;
  }

  return words.slice(0, maxWords).join(" ") + "...";
}

// Utility function untuk memotong teks menjadi maksimal karakter
export function truncateCharacters(
  text: string,
  maxChars: number = 200
): string {
  if (!text) return "";

  if (text.length <= maxChars) {
    return text;
  }

  return text.substring(0, maxChars).trim() + "...";
}
