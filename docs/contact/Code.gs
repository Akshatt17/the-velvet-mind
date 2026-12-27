/**
 * Receives messages from the website's contact form and emails them to the
 * Google account that owns this script. Stores and logs nothing.
 * Setup steps: docs/contact/README.md
 */
const LIMITS = { name: 100, email: 254, message: 2000 };
const MAX_PER_HOUR = 20;

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const name = clean_(data.name).replace(/\s+/g, " ");
    const email = clean_(data.email);
    const message = clean_(data.message);

    // "website" is a hidden field that only bots fill in.
    if (data.website) return reply_(false);
    if (data.consent !== true) return reply_(false);
    if (!name || name.length > LIMITS.name) return reply_(false);
    if (email.length > LIMITS.email || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return reply_(false);
    if (!message || message.length > LIMITS.message) return reply_(false);
    if (!underLimit_()) return reply_(false);

    MailApp.sendEmail({
      to: Session.getEffectiveUser().getEmail(),
      replyTo: email,
      // No personal details in the subject: it shows on lock screens.
      subject: "New message from the website",
      body: "Name: " + name + "\nEmail: " + email + "\n\n" + message,
    });
    return reply_(true);
  } catch (error) {
    return reply_(false);
  }
}

function clean_(value) {
  return typeof value === "string" ? value.trim() : "";
}

/** Caps messages per clock hour, so a bot cannot flood the mailbox. */
function underLimit_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(5000);
  try {
    const cache = CacheService.getScriptCache();
    const key = "count-" + Math.floor(Date.now() / 3600000);
    const count = Number(cache.get(key)) || 0;
    if (count >= MAX_PER_HOUR) return false;
    cache.put(key, String(count + 1), 3600);
    return true;
  } finally {
    lock.releaseLock();
  }
}

function reply_(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(
    ContentService.MimeType.JSON,
  );
}
