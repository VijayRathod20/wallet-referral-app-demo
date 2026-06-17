# WalletPay — Wallet + Referral App (Demo)

An interactive, responsive HTML/CSS/JS prototype built for the **Wallet + Referral
Android App** PRD. It demonstrates the full user app **and** the admin panel so the
client can click through every screen before a single line of backend is written.

> Front-end demo only — no real money, no backend. In production this UI is wired to
> a **PHP + MySQL REST API** and shipped as a native/hybrid **Android app**.

## Open it
- **`index.html`** — the mobile app (phone frame on desktop, full-screen on mobile)
- **`admin.html`** — the admin panel (responsive dashboard)

Just open `index.html` in a browser, or visit the live link.

## Screens included (mapped to the PRD)

**User app**
- Mobile signup / **OTP login** (+ forgot-password style flow)
- **Dashboard** — User ID, wallet balance, total earnings, referral count, latest transactions
- **Wallet** — balance, deposit & withdrawal history, transaction details
- **Deposit** — request form, screenshot upload, status tracking
- **Withdrawal** — request form, bank/UPI selection, history
- **Referral** — unique code, link sharing, team members list, referral income
- **Profile** — name, mobile, email, UPI, bank, photo
- **Notifications** — deposit/withdrawal approved, announcements

**Admin panel**
- **Dashboard** — total users, active users, deposits, withdrawals
- **User Management** — view, edit, block/unblock
- **Deposit Management** — view requests, approve/reject (with proof)
- **Withdrawal Management** — view requests, approve/reject
- **Referral Management** — set commission, view reports
- **Notification Management** — send push, create announcements
- **Reports** — daily, monthly, user-activity

## Files
| File | Purpose |
|------|---------|
| `index.html` / `app.js` | User mobile app + navigation |
| `admin.html` / `admin.js` | Admin panel + navigation |
| `styles.css` | App styling | 
| `admin.css` | Admin styling |

## Production stack (proposed)
- **Frontend:** Android (Kotlin/Java) or Flutter; this HTML maps 1:1 to the screens
- **Backend:** PHP REST API + **MySQL**
- **Auth:** Mobile + OTP (SMS gateway)
- **Notifications:** Firebase Cloud Messaging (FCM)
- **Admin:** PHP web panel (this UI, wired to the DB)
