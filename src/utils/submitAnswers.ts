import { SURPRISE_CONFIG } from '../config/surpriseConfig';
import type { QuizAnswers } from '../components/QuizSection';

export interface SubmissionPayload {
  sessionId: string;
  event: 'quiz_completed' | 'date_manifested';
  answers: QuizAnswers;
  manifestedDate: boolean;
}

const WEBHOOK_URL = (import.meta.env.VITE_SHEET_WEBHOOK_URL ?? '').trim();

export const isSheetSyncEnabled = WEBHOOK_URL.length > 0;

export function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `ny2027-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Sends quiz answers & 5-Jan response to the configured Google Apps Script Web App.
 * Uses mode: 'no-cors' + text/plain to avoid CORS preflight failures on mobile browsers
 * (including Safari, Chrome, WhatsApp, and Snapchat in-app browsers).
 */
export async function submitToGoogleSheet(
  payload: SubmissionPayload
): Promise<{ sent: boolean; skipped?: boolean }> {
  if (!WEBHOOK_URL) {
    return { sent: false, skipped: true };
  }

  try {
    await fetch(WEBHOOK_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        sessionId: payload.sessionId,
        name: SURPRISE_CONFIG.herName,
        nickname: SURPRISE_CONFIG.herNickname,
        event: payload.event,
        answers: payload.answers,
        manifestedDate: payload.manifestedDate,
      }),
    });

    return { sent: true };
  } catch {
    return { sent: false };
  }
}
