import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
});

export async function analyzeDocuments(fileList) {
  const formData = new FormData();
  for (const f of fileList) formData.append('files', f);

  const uploadResp = await api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  const uploaded = uploadResp?.data?.files || [];

  const analyzeResp = await api.post('/analyze', {
    files: uploaded.map((f) => ({
      storedName: f.storedName,
      originalName: f.originalName,
      mimeType: f.mimeType,
      size: f.size,
    })),
  });

  return analyzeResp.data;
}

export async function getReport(reportId) {
  const r = await api.get(`/report/${reportId}`);
  return r.data;
}

export async function listReports() {
  const r = await api.get('/report');
  return r.data;
}

export async function getLogs() {
  const r = await api.get('/logs');
  return r.data;
}

