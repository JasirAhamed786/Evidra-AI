function chunkText(text, { chunkSize = 2000, overlap = 200 } = {}) {
  const t = text || '';
  if (!t.trim()) return [''];

  const chunks = [];
  let start = 0;
  while (start < t.length) {
    const end = Math.min(t.length, start + chunkSize);
    chunks.push(t.slice(start, end));
    if (end === t.length) break;
    start = Math.max(0, end - overlap);
  }
  return chunks;
}

module.exports = { chunkText };

