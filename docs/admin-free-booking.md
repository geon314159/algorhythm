# Administrator free bookings — server integration contract

The frontend is ready but intentionally does not offer free bookings until an authenticated booking month response includes `features: {adminFreeBooking: true}`. Do not advertise this feature until the **currently deployed** Apps Script booking implementation has been updated and tested. The GitHub frontend cannot deploy Apps Script.

## Server changes

- In the locked bookingCreate handler, recognize `type: 'admin'` only after server-side administrator authorization (`admin_(a)`). Validate date/start/end using existing booking date, future time and integer-minute checks. Keep the existing date window and prohibit overlaps, including fixed bookings. No team membership requirement or per-team quota/duration cap. Store title and display booker as bounded, trimmed strings (1–100 chars); headcount integer 1–999. Preserve actual actor as createdBy/updatedBy. Do not store a user-supplied actor ID.
- In bookingEvents_, expose type='admin', title, headcount, and display booker for admin free bookings, including read-only calendar views; never expose credentials. Existing regular/project serialization remains unchanged.
- In bookingValidateEvents_, perform overlap validation for all events, but skip admin records for team/member quota counters. Use the existing script lock for all writes.
- In bookingEdit/bookingCancel, require server-side admin authorization when the persisted target event has type='admin'. Do not trust the incoming type. Edit title/booker/headcount and time with original id/date/start/end/rev concurrency checks. A no-op test must include title, booker, headcount. Keep normal event policies unchanged.
- Return the usual authoritative booking month response from mutations and include the capability flag on each bookingMonth response and each item of bookingMonths. Only advertise the capability after all read/write routes have been implemented.
- Test: reject non-admin creation/edit/cancel of admin records; reject overlap with regular/project/admin/fixed records; accept 6-hour and minute-level reservations and 24:00 end; reject invalid time/date and empty/oversized title/booker; verify concurrent updates and read-only display.
- Redeploy the existing Apps Script web app as a new version, retaining the endpoint and database. Do not overwrite current server source with an older backup.
