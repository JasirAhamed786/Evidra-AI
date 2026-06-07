const allowed = new Set(['.pdf', '.txt', '.md', '.markdown', '.csv']);

function getExt(name) {
  const idx = name.lastIndexOf('.');
  return idx >= 0 ? name.slice(idx).toLowerCase() : '';
}

function validateUploadFiles(files) {
  if (!Array.isArray(files) || files.length === 0) {
    return { ok: false, message: 'No files provided' };
  }

  const maxBytes = 25 * 1024 * 1024;
  for (const f of files) {
    if (!f || !f.originalname) return { ok: false, message: 'Invalid file payload' };

    const ext = getExt(f.originalname);
    if (!allowed.has(ext)) {
      return { ok: false, message: `Unsupported file type: ${f.originalname}` };
    }

    if (f.size <= 0) return { ok: false, message: `Empty file: ${f.originalname}` };
    if (f.size > maxBytes) return { ok: false, message: `File too large: ${f.originalname}` };
  }

  return { ok: true, message: 'ok' };
}

module.exports = { validateUploadFiles };

