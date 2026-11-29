# Security Summary

A full security review and remediation pass was completed across the Express backend (`server.ts`), React frontend (`src/`), Firestore security rules (`firestore.rules`), and project dependencies (`package.json`).

### Findings & Fixes Implemented

1. **Server-Side Request Forgery (SSRF) & Redirect Validation Bypass (`server.ts`)**
   - **Impact:** Media streaming, audio proxy, IPTV channel resolver/verifier, and HLS playlist/segment proxy endpoints previously validated only initial URL strings with partial IPv4 checks, leaving DNS-rebound hosts, IPv6-mapped IPv4 addresses (`[::ffff:127.0.0.1]`), CGNAT (`100.64.0.0/10`), cloud metadata (`169.254.169.254`), and HTTP `3xx` redirects exposed.
   - **Fix:** Added `isPrivateOrReservedIp`, `assertSafeExternalUrl` (performing DNS lookup and blocking private/loopback/link-local/CGNAT/reserved IPv4 & IPv6 targets), and `safeFetchExternal` (using `redirect: "manual"` with hop-by-hop validation and a 5-hop cap) at `server.ts` lines 411–556, enforced across `/api/music/stream` (line 6347), `/api/audio/stream` (line 6532), `/api/music/proxy` (line 6634), `/api/video/file-stream` (lines 6981, 7014), `/api/iptv/verify-stream` (line 9654), `/api/iptv/resolve-channel` (line 9971), `/api/proxy-m3u8` (lines 10974–10982, plus a 2 MB manifest cap and URI scheme filtering), and `/api/proxy-segment` (lines 11076–11093, plus a 25 MB size cap).

2. **Reflected HTML/Script Injection in Direct Downloader Portal & Verification Emails (`server.ts`)**
   - **Impact:** `/api/video/direct-download-page` interpolated `title`, `imdbId`, `tmdbId`, `season`, `episode`, torrent hashes, and external URLs directly into raw HTML, and verification email templates embedded unvalidated link schemes.
   - **Fix:** Escaped rendered text and URL attributes using `escapeHtml`, enforced strict numeric/hex format validation on `imdbId`, `tmdbId`, `season`, `episode`, and YTS torrent hashes in `/api/video/direct-download-page` (`server.ts` line 6764 onwards), and introduced `sanitizeVerificationLink` (`server.ts` line 8367) for auth email links.

3. **Shell Execution & Missing Auth Guards (`server.ts`)**
   - **Impact:** `/api/admin/download-code` invoked shell commands via `exec`, and `/api/ai/draft-response` lacked authentication middleware.
   - **Fix:** Replaced `exec` with argument-array `execFile("zip", ...)` / `execFile("tar", ...)` in `/api/admin/download-code` (`server.ts` lines 8232, 8257) and added `requireFirebaseAuth` to `/api/ai/draft-response` (`server.ts` line 8290).

4. **Missing Ownership Checks & Mass Assignment (`server.ts`)**
   - **Impact:** Signed-in users could submit or query arbitrary `orderTrackingId` PesaPal payment records, and `/api/social/rooms/:id` spread raw `req.body` fields into room state, allowing overwrite of `hostUid` and `createdAt`.
   - **Fix:** Enforced `userUid === req.user.uid` (unless authorized executive) on `/api/pesapal/submit-mpesa-code` (`server.ts` line 7527) and `/api/pesapal/check-status` (`server.ts` line 7638); restricted `/api/social/rooms/:id` updates (`server.ts` line 11218) to an explicit field allowlist, immutable `hostUid`/`createdAt`, host-only modification after creation, a 1,000-room memory cap, and generic error messages.

5. **Unsafe Client URL Rendering & Raw DOM Markup (`src/`)**
   - **Impact:** User-provided stream URLs, dynamic hrefs (`activePlayerUrl`, download portal links, embed URLs, music track URLs), and the startup error recovery UI risked unsafe `javascript:` / `data:` URLs or raw `innerHTML` injection.
   - **Fix:** Added `sanitizeExternalUrl` in `src/lib/safeWeb.ts` (line 223) and enforced it across `src/App.tsx` (lines 7749–7751, 8402, 20239–20270), `src/components/EmbedAppModal.tsx` (line 24), `src/components/DynamicIslandMusicPlayer.tsx` (lines 102–103, 368–370), and `src/components/FootballCenter.tsx` (lines 515, 868, 1401). Replaced `innerHTML` error UI in `src/main.tsx` (lines 53–69) with `document.createElement` and `textContent`. Disabled guest mode browsing (`src/components/AuthGate.tsx` & `src/App.tsx`) so authentication is required before accessing protected content.

6. **Database Access Control & Dependency Updates (`firestore.rules`, `package.json`)**
   - **Impact:** Firestore rules allowed unbounded `points` on initial user creation, unconstrained chat updates, unconstrained review `likes` edits, and unvalidated payment amounts. Direct dependency `nodemailer` (`9.0.5`) had known moderate advisories.
   - **Fix:** Hardened and deployed `firestore.rules` (user signup `points <= 5000`, split chat `create` `senderUid` enforcement & `update` restricted to `deleted`/`seenBy` unless author/admin, integer `+-1` `likes` increments on `/movie_reviews`, and `amountPaid > 0` on `/payments`). Upgraded `nodemailer` to `^10.6.1`.

## PoC Verification

All checks were executed against the compiled production server (`dist/server.cjs` running on local port `3012`) and verified directly:

| Test Case | Request / Input | Observed Result | Outcome |
| --- | --- | --- | --- |
| Loopback SSRF via M3U8 proxy | `GET /api/proxy-m3u8?url=http://127.0.0.1:3012/api/health` | HTTP `403` | Pass |
| Cloud metadata SSRF via audio stream | `GET /api/audio/stream?url=http://169.254.169.254/latest/meta-data/` | HTTP `403` | Pass |
| IPv6-mapped loopback bypass via IPTV verifier | `GET /api/iptv/verify-stream?url=http://%5B::ffff:127.0.0.1%5D/` | HTTP `400` | Pass |
| Reflected XSS via downloader portal title | `GET /api/video/direct-download-page?title=%3Cscript%3Ealert(1)%3C/script%3E` | HTTP `200`; `0` raw `<script>alert(1)</script>` tags, `2` HTML-escaped `&lt;script&gt;alert(1)&lt;/script&gt;` outputs | Pass |
| Unauthenticated AI draft endpoint | `POST /api/ai/draft-response` with JSON body and no `Authorization` header | HTTP `401` | Pass |
| Unauthenticated room state overwrite | `POST /api/social/rooms/room123` with `{"hostUid":"attacker"}` and no token | HTTP `401` | Pass |
| Unauthenticated PesaPal M-Pesa submission | `POST /api/pesapal/submit-mpesa-code` with no token | HTTP `401` | Pass |
| Guest browsing removal in production bundle | Inspected built `dist/` bundle for `"Browse as Guest"`, `"Continue as Guest"`, `"authgate-guest-browse"` | No guest mode strings present; `"authgate-install-app-btn"` preserved | Pass |
| TypeScript check & production build | `tsc --noEmit` and `npm run build` | Both exited cleanly with zero errors | Pass |
| Firestore rules deployment | Deployed updated `firestore.rules` to project | Rules deploy completed without errors | Pass |
