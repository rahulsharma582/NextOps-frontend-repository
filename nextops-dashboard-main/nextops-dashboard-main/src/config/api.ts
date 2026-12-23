/**
 * NextOps Industrial - Central API Configuration
 * Production API Gateway for SCADA Telemetry & Plant Analytics
 */

// Use the Nginx same-origin proxy by default. Set VITE_API_BASE_URL only
// when the frontend is intentionally deployed with a separate API gateway.
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/v1';
export const COPILOT_API_BASE_URL = import.meta.env.VITE_COPILOT_API_BASE_URL || 'https://ai.nextops.live';

export const API_ENDPOINTS = {
  HEALTH: '/health',
  // Axion Ingestion Service currently exposes telemetry, not the legacy /devices API.
  DEVICES: `${API_BASE_URL}/telemetry`,
  DEVICE_LATEST: (id: string) => `${API_BASE_URL}/devices/${encodeURIComponent(id)}/latest`,
  DEVICE_TRENDS: (id: string, hours: number = 1) => `${API_BASE_URL}/devices/${encodeURIComponent(id)}/trends?hours=${hours}`,
  TOP_ANOMALOUS: `${API_BASE_URL}/devices/top-anomalous`,
  SUMMARY: `${API_BASE_URL}/dashboard/summary`,
  THROUGHPUT: `${API_BASE_URL}/dashboard/throughput`,
  REGIONS: `${API_BASE_URL}/dashboard/regions`,
  ALARMS: `${API_BASE_URL}/alarms`,
  COPILOT_CHAT: `${COPILOT_API_BASE_URL}/chat`,
  COPILOT_CHAT_STREAM: `${COPILOT_API_BASE_URL}/chat/stream`,
  COPILOT_HEALTH: `${COPILOT_API_BASE_URL}/health`,
} as const;
