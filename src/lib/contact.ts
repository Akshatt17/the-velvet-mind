/**
 * Google Apps Script web app that emails messages to the clinic's mailbox.
 * If this is emptied, the contact page shows a notice instead of the form.
 * Setup: docs/contact/README.md
 */
export const CONTACT_ENDPOINT: string =
  "https://script.google.com/macros/s/AKfycby2wnFAJ9sbOGRZGEVvWd5AMDlEH5QMiVqCu-EAvbCjuu79GaaE2tpKnQNmF1HRh9GasQ/exec";

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  consent: boolean;
  /** Hidden field; real visitors leave it empty. */
  website: string;
}

const TIMEOUT_MS = 20_000;

/** Resolves true only when the script confirms it handed the email over. */
export const sendContactMessage = async (
  endpoint: string,
  message: ContactMessage,
): Promise<boolean> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    // A plain string body goes as text/plain, which avoids a CORS preflight
    // that Apps Script cannot answer.
    const response = await fetch(endpoint, {
      method: "POST",
      body: JSON.stringify(message),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
    });
    if (!response.ok) return false;
    const result: unknown = await response.json();
    return (
      typeof result === "object" && result !== null && "ok" in result && result.ok === true
    );
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
};
