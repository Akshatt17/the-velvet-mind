# Contact form setup

The form posts to a small Google Apps Script. The script emails each message to the
Google account that owns it. The website keeps no copy.

## One-time setup (about 10 minutes)

1. Create a Google account used only for website messages. Turn on two-step verification.
2. Signed in to that account, open <https://script.google.com> and create a new project.
3. Replace the sample code with [`Code.gs`](Code.gs) and save.
4. Choose **Deploy → New deployment → Web app**. Set **Execute as** to **Me** and
   **Who has access** to **Anyone**.
5. Approve the permissions Google asks for (send email as you, see your email address).
6. Copy the web app URL, which ends in `/exec`, into `CONTACT_ENDPOINT` in
   [`src/lib/contact.ts`](../../src/lib/contact.ts). The URL is not a secret.

Until step 6 the contact page shows a "Messages Open Soon" notice.

## Good to know

- After changing the script, deploy a **new version** of the same deployment, so the URL stays the same.
- Limits: 20 messages an hour (set in the script). Google also caps a free account at
  100 email recipients a day. Past either limit the visitor sees an error, never a false "sent".
- Email is not end-to-end encrypted. Use the form for first contact, not clinical records.
- Decide who can open the mailbox, how fast to reply, and when to delete messages.
