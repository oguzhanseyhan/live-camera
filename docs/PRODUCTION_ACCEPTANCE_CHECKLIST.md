# YEO production acceptance checklist

This checklist is for controlled verification of the existing Apps Script deployment. It is deliberately separate from the live application code.

## Protected components

Do not replace or rewrite these components as part of routine verification:

- Contractor `Index.html`, contractor OTP/session flow and contractor history.
- GitHub camera page at the repository root, its capture protocol and its photo/video handling.
- Existing Drive upload modules and video playback modules.
- Existing main Google Sheets register, its headers, historic rows and `YEO_Yedek_*` backup tabs.
- Current Apps Script web-app deployment settings.

Never run `migrateLegacySchema()` or `repairExistingMediaLinks()` as a general health check. They are data-changing maintenance functions, not smoke tests.

## Test environment

Use a separate test spreadsheet and a separate Apps Script deployment for tests that create rows, upload media, send email, approve/reject, or alter engineer status. Do not create artificial rows in the production register merely to test a workflow.

Before testing, confirm that the deployed Apps Script URL points to the intended deployment version and that the YEO evidence folder remains restricted/private.

## Contractor acceptance

- [ ] A contractor can request a one-time code and sign in using their own verified email.
- [ ] A test can be selected from the active test catalog.
- [ ] A new photo and a new video can be captured through the YEO camera flow.
- [ ] Upload completion returns one test ID and creates exactly one register row.
- [ ] The row starts as `ONAY BEKLİYOR` and contains the correct media links and contractor email.
- [ ] GPS is stored when permission is granted; GPS denial does not discard a successfully uploaded test.
- [ ] The contractor's history shows only the records allowed by the current email-based access policy.

## Center acceptance

- [ ] Each engineer signs in with their own email, the shared PIN policy and their email OTP.
- [ ] Every active engineer sees the same pending queue.
- [ ] The engineer identity shown in the panel matches the verified email session.
- [ ] Photo previews appear automatically in two-photo batches.
- [ ] Video plays inline and the fallback player works for an existing test record.
- [ ] A single approval or rejection updates status, decision timestamp, engineer identity and center note.
- [ ] A rejection without a reason is blocked.
- [ ] The contractor decision email is sent, or the panel clearly reports an email-delivery warning without undoing the saved decision.
- [ ] Two engineers reviewing the same test cannot overwrite a decision already recorded by the other engineer.

## Presence acceptance

Use two separate engineer accounts and two separate browser sessions:

- [ ] A verified, active engineer appears online after the next heartbeat.
- [ ] The other engineer sees the presence change without a manual page reload.
- [ ] Explicit logout marks the engineer offline.
- [ ] Closing a normal browser tab attempts an immediate offline signal.
- [ ] An abrupt browser close or network loss expires online status after the configured 30-second heartbeat window.
- [ ] A backgrounded but still active tab is not incorrectly treated as an explicit logout.

## PWA acceptance

- [ ] The launcher opens the existing contractor Apps Script URL.
- [ ] The center shortcut opens the same deployment with `?page=center`.
- [ ] The PWA shell installs on a supported mobile browser.
- [ ] The shell can open from cache while offline; actual test submission and review remain online-only.
- [ ] The camera module continues to open from inside the contractor form.

## Known manual-only checks

The repository does not have authenticated access to the user's live Google Apps Script, Drive or Sheets account. Therefore the checks above that require real Google account state, actual email delivery, permissions, or media upload must be performed against the separate test deployment by an authorized account holder. This document does not claim those live checks have passed.
