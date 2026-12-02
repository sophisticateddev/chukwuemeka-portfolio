# Sojourn Orders clips

Scripts that record the Sojourn Orders case study clips. They run a copy of the live code on this machine,
with its own database and the app's own demo people, sites and orders (all made up), and block every request
that leaves the machine. Never point them at the live app or its database, and never use real orders.

The app's code is in the private GitHub repo `sophisticateddev/Sojourn-Purchase-order`. Don't change it.
The live app is built from `main`. The first clips used `822bf94` (15 Nov 2026, confirmed live on 2 Dec 2026).

## Set up (in a scratch folder, never in a checkout of the app)

1. Clone the repo read-only and export the live commit: `git -C <clone> archive <commit> | tar -x -C <folder>`, then `npm ci` there.
2. In the exported copy only:
   - `supabase/config.toml`: set `project_id = "sojourn-rec"`, move every `5432x` port to `5562x` (and
     `shadow_port` to 55620), and set `site_url` to port 3200. Other Supabase projects on this machine keep their ports.
   - `supabase/seed.sql`: the seeded admin has the owner's real name. Rename it to `'Sam'` everywhere in the
     file, and point `configure_dispatch` at port 3200. Then append `seed-extras.sql` (in this folder), which adds:
     `update public.settings set site_required = true, supplier_required = true;` (as live) and two more
     made-up orders waiting for Mark: "Copper pipe 15mm ×20", £186, Priya, Yard & office, Plumb Center,
     collection tomorrow; "Trade white emulsion 10L ×6", £312, Dave, Cleethorpes extension, Dulux Decorator
     Centre, delivery in two days. Also append: the demo suppliers' accounts already answered (Travis Perkins,
     Jewson, Plumb Center, HSS Hire, Selco yes; Dulux Decorator Centre, Wickes no), so clips show the normal form;
     and 59 made-up closed orders from June to November in whole pounds (about £110 a month, steady), so Reports
     has history. Keep that history below the real figures on the case study (£3,580 to 23 Nov 2026), and steady,
     or the app's "up X% on the period before" reads like a result.
3. Start the database with the repo's own CLI (the Homebrew one is too old for its config):
   `TWILIO_ACCOUNT_SID=x TWILIO_MESSAGE_SERVICE_SID=x SUPABASE_AUTH_SMS_TWILIO_AUTH_TOKEN=x npx supabase start -x studio,imgproxy,vector,logflare,supavisor,postgres-meta`.
   Text codes for the demo phones are fixed at 123456, so nothing is sent.
4. `apps/orders/.env.local`: the local URL and keys that `supabase start` prints, `NOTIFY_SECRET=local-dev-secret`,
   `EMAIL_TRANSPORT=log`, `SMS_TRANSPORT=log`, `APP_URL=http://localhost:3200`. No live keys, no push keys.
5. `npm run build -w apps/orders`, then from `apps/orders`: `npx next start -p 3200`.

## Record

Needs ffmpeg and Playwright's Chromium. Reset the demo data before every take, because a take changes orders:
run `reset.sh` from the exported copy. Then, from the portfolio folder:

    SO_OUT=<output folder> node scripts/clips/sojourn-orders/approve.mjs

Frames come straight from the browser at 2x and the page runs 5 times slower while recording, then the video
is sped back up (see `lib.mjs`). Swipes use mouse events, as the app's own swipe tests do, with a soft circle
that follows the finger. Watch every clip for the owner's name, numbers that don't add up (a badge that
hasn't caught up) and anything private.

## Shot list

| Script | Shows | Notes |
|---|---|---|
| `new-order.mjs` | Dave taps a recent order (cement) to fill the form, chooses what it's for, sends it | Tap only chips that are fully on screen. |
| `offline.mjs` | The connection is cut, Dave sends: "Saved on your phone", signal back, "sent", Home | Home while offline isn't filmed: in 822bf94 it didn't list the order waiting for signal (2 Dec 2026). This follows the app's own offline test. |
| `pair.mjs` | Two phones, one clock: Dave sends timber £285, it arrives on Mark's Approvals, Mark swipes, Dave's order turns Approved | The Undo wait is cut. Ends with both counts agreeing. |
| `deliveries.mjs` | Overdue and today; Dave taps Arrived on the cement | |
| `reports.mjs` | Sam: this month, then this year, scrolling to spend by month, status and site | Uses the made-up history. |
| `theme.mjs` | Home, light to dark and back with the phone's setting | |
| `desktop.mjs` | 1088px window: Sam approves with the button, then Deliveries, badge drops to 2 | Not the More page: locally it says notifications aren't set up (no push keys), which isn't true live. |
| `route.mjs` | Dave types £40, £420, £3,000: approved straight away, Sam or Mark, Sam only | Shows behaviour, not the limits themselves. |
| `form.mjs` | "Add if you like": priority, quote photo, note; Dave adds a note | |
| `lock.mjs` | Mark returns after a while away and unlocks with his PIN | "Away" is set off camera (last-seen moved back, then a visibilitychange). |
| `reject.mjs` | Swipe left on the emulsion, the sheet asks why, "Get another quote", rejected | |
| `stills.mjs` | Full story stills: sign-in, tips, Home, New order, suggestions, an order, Approvals dark, People | Run with `SO_SLOW=1`. Writes straight into `public/images/work/sojourn-orders/`. |
| `approve.mjs` | Mark's Approvals: three orders waiting, swipe one right, "Approved £186 for Priya" with Undo, the badge drops to 2 | Swipe on the card's words, not its buttons, and hold at the end so "Approve" shows before letting go. The approval is sent only when Undo goes (6.5s), so that wait is cut and the clip ends once the badge says 2. |

When you're finished: `npx supabase stop` in the copy, stop the server, delete the folder.
