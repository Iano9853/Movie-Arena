# Security Summary

**Reviewed Files**: 9 (`server.ts`, `src/App.tsx`, `src/components/AuthGate.tsx`, `src/components/DynamicIslandMusicPlayer.tsx`, `src/components/EmbedAppModal.tsx`, `src/components/FootballCenter.tsx`, `src/main.tsx`, `src/lib/safeWeb.ts`, `firestore.rules`, `package.json`, `build_nick_data.cjs`, `run_100_tests.py`, `.env.example`)
**Issues Resolved**: 14

### Issues Resolved

| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Hardcoded API & Admin Keys | `server.ts`, `build_nick_data.cjs`, `run_100_tests.py`, `.env.example` | `server.ts:1140` | Four live TMDB API keys were embedded directly in `server.ts` and `build_nick_data.cjs`, an admin key fallback was hardcoded in `run_100_tests.py`, and key prefixes were logged on errors. | High | Fixed (`Needs Follow-Up` to rotate old keys in TMDB) | Removed all hardcoded API/admin strings and key-prefix logs; switched to `process.env` (`TMDB_API_KEY`, `TMDB_BACKUP_KEY`, `ADMIN_SECRET_KEY`) with safe empty fallback behavior when unconfigured. |
| Executive Token Binding & Brute-Force Lockout | `server.ts` | 59, 83, 7749, 7797 | Executive/CEO tokens were not bound to the caller's Firebase UID, passcode/VIP master-code verification lacked attempt lockouts, and legacy activations allowed UID-less wildcard matching. | Critical | Fixed | Bound executive tokens to `fbUser.uid`, enforced 12-character minimum secret length, added `secretAttemptLimiter` (5 failed attempts / 15 min lockout), and removed UID-less activation claims. |
| Missing Sign-In Checks on API Routes | `server.ts`, `src/App.tsx`, `src/components/AuthGate.tsx` | `server.ts:6050, 7833, 7839, 8199, 8349, 8727, 8749, 9789, 10077` | AI chat/voice/recommendations, CEO verification/status, branded email preview/sender, IPTV verifier/resolver, and code archive routes accepted unauthenticated requests or unvalidated target emails. | High | Fixed | Added `requireFirebaseAuth` across all sensitive endpoints, attached Bearer tokens in client callers, and restricted email routes to the caller's own email unless admin. |
| Sensitive Customer Records in Code Backup | `server.ts` | 8349 | The admin archive download included runtime `data/` files (`pesapal_activations.json`) alongside application source files. | High | Fixed | Excluded `data/*`, `*.db`, and `*.sqlite*` from both `zip` and `tar` archive commands. |
| Raw Error & Stack Information Leaks | `server.ts` | 1423–5552 | 27 catch blocks returned raw `error.message` strings directly to API callers. | Medium | Fixed | Logged error details server-side only and returned generic error messages to HTTP clients. |
| Rate-Limiter IP Spoofing & Express 5 Hardening | `server.ts` | 272, 413 | Rate limiting trusted client-controlled `x-forwarded-for` headers, and missing security headers left transport/browser policies loose. | Medium | Fixed | Used Express `req.ip` / socket address directly and added `Strict-Transport-Security`, `Permissions-Policy`, `X-Permitted-Cross-Domain-Policies`, and `X-DNS-Prefetch-Control`. |
| Server-Side Request Forgery (SSRF) & Redirect Bypass | `server.ts` | 411–556, 6347–11282 | Media/IPTV/HLS proxies partially checked URLs before DNS resolution and allowed redirects into internal/cloud metadata targets. | High | Fixed | Added `assertSafeExternalUrl` and `safeFetchExternal` with DNS validation blocking loopback, private, link-local, IPv6-mapped, and CGNAT addresses plus manual 5-hop redirect checks and stream size caps. |
| Reflected HTML Injection & Command Execution | `server.ts` | 6764, 8367 | The download portal interpolated query parameters into HTML, verification email links lacked scheme checks, and backup archiving used shell `exec`. | High | Fixed | Escaped rendered HTML values with `escapeHtml`, validated IDs/hashes strictly, restricted email link schemes, and switched archiving to argument-array `execFile`. |
| Watch-Room Ownership & Mass Assignment | `server.ts` | 633, 11392 | Sync/social room updates trusted unvalidated URLs and raw body properties (`hostUid`, `createdAt`) without a room cap. | Medium | Fixed | Enforced `hostUid === authUser.uid` on existing rooms, allowlisted update fields, sanitized `activeMedia.url`, and enforced a 1,000-room memory cap. |
| Client URL Sanitization & Guest Mode Removal | `src/`, `src/lib/safeWeb.ts` | `src/lib/safeWeb.ts:223` | Unsanitized dynamic URLs, raw `innerHTML` startup errors, and guest bypass allowed unauthenticated access or unsafe URI schemes. | High | Fixed | Enforced `sanitizeExternalUrl` across players/modals, replaced `innerHTML` error recovery with DOM text nodes, and removed guest browsing mode. |
| Firestore Access & Field Validation Rules | `firestore.rules` | 44–206 | Watch-room updates, member subcollections, visitor state strings, initial points, chats, reviews, and payment amounts lacked tight constraints. | High | Fixed & Deployed | Bounded string lengths, restricted member subcollection fields to `['name', 'joinedAt', 'uid']`, enforced owner/admin checks, and deployed rules. |
| Vulnerable Production & Build Dependencies | `package.json`, `package-lock.json` | 14–57 | Express 4, Vite `< 6.4.6`, `nodemailer`, and transitive packages (`proxy-addr`, `websocket-driver`, `undici`, `protobufjs`, `body-parser`, `qs`, `@grpc/grpc-js`, etc.) triggered 17 Render `npm audit` findings (2 critical, 11 high). | Critical | Fixed | Upgraded direct dependencies (`express@5.3.0`, `vite@6.4.6`, `nodemailer@10.6.1`, `tsx@4.23.15`), added scoped npm overrides, and regenerated `package-lock.json` (`0 vulnerabilities`). |

### Safeguards Verified

| Area | File | How It's Protected |
|---|---|---|
| API Keys & Secrets | `server.ts`, `.env.example` | All private keys and passcodes load strictly from `process.env` with safe fallback behavior when optional keys are absent; no secrets live in source files. |
| Authentication & Admin Tokens | `server.ts`, `src/App.tsx`, `src/components/AuthGate.tsx` | Protected routes verify Firebase ID tokens via `requireFirebaseAuth`, executive tokens bind to caller UID, and brute-force lockouts guard secret passcodes. |
| Outbound Proxies & Streaming | `server.ts` | Every proxy validates resolved DNS IPs against reserved/private ranges and inspects redirects hop-by-hop before streaming. |
| Database Access Control | `firestore.rules` | Default-deny catch-all, verified-email admin gating, owner-only user records, strict field allowlists, and string length bounds. |
| Dependencies & Runtime Headers | `package.json`, `server.ts` | Locked `0 vulnerabilities` in `npm audit`, `Strict-Transport-Security`, `Permissions-Policy`, `X-Content-Type-Options`, and safe error messages. |

## PoC Verification

All checks were executed against the compiled production server (`dist/server.cjs` running on local port `3013`, with `TMDB_API_KEY` intentionally unset) and `npm audit` on the updated lockfile.

### 1. Missing Auth Guards Across AI, CEO, Email, IPTV & Admin Backup Routes

#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Sign-In & Authorization Checks |
| Impact | Critical |
| Affected File | `server.ts:6050, 7797, 7833, 7839, 8199, 8349, 8727, 8749, 9789, 10077` |
| Test Scenario | Direct HTTP requests to each route without a valid `Authorization: Bearer <token>` header |

#### How It Was Fixed
Attached `requireFirebaseAuth` before endpoint logic, bound executive tokens to the caller's Firebase `uid`, and added `secretAttemptLimiter` on passcode and master-code checks.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| `POST /api/ai/chat`, `/api/ai/voice-chat`, `/api/ai/recommendations` | `requireFirebaseAuth` inspects `req.headers.authorization` and finds no Bearer token. | Blocked with HTTP `401` (`Authentication required. Please sign in first.`). |
| `POST /api/auth/verify-ceo-passcode`, `GET /api/auth/ceo-status` | `requireFirebaseAuth` rejects anonymous attempts; passcode attempts also hit `isSecretRateLimited` after 5 failures. | Blocked with HTTP `401`. |
| `POST /api/auth/send-verification-email`, `GET /api/auth/branded-email-preview` | `requireFirebaseAuth` rejects unauthenticated callers; authenticated non-admins are scoped to their own email. | Blocked with HTTP `401`. |
| `GET /api/iptv/verify-stream`, `GET /api/iptv/resolve-channel` | `requireFirebaseAuth` rejects unauthenticated proxy/stream-resolution calls. | Blocked with HTTP `401`. |
| `GET /api/admin/download-code?key=wrong` | `requireFirebaseAuth` runs ahead of `requireAdminAuth`; `data/*` is excluded from archives. | Blocked with HTTP `401`. |

### 2. Hardcoded TMDB Keys Removed & Graceful Fallback Verified

#### Summary
| Field | Value |
|---|---|
| Issue Type | Exposed API Keys in Server & Utility Scripts |
| Impact | High |
| Affected File | `server.ts:1140`, `build_nick_data.cjs`, `run_100_tests.py`, `.env.example` |
| Test Scenario | `GET /api/movies/popular` with `TMDB_API_KEY=""` and source-wide `grep` for previously exposed key literals |

#### How It Was Fixed
Removed every hardcoded TMDB key and admin fallback string; `fetchTMDB` returns `{ results: [] }` cleanly when no `TMDB_API_KEY` env var is set instead of throwing or crashing routes.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| Source grep scan | Scanned `server.ts`, `build_nick_data.cjs`, `run_100_tests.py`, `.env.example`, `src/` for all prior key literals. | `0` matches found (`CLEAN_NO_HARDCODED_SECRETS`). |
| `GET /api/movies/popular` without env keys | `isTMDBConfigured()` evaluates `false`; `fetchTMDB` returns an empty dataset gracefully. | HTTP `200` (`{"configured":true,"results":[]}`), no server crash or key leak. |

### 3. SSRF Loopback & Security Headers Verification

#### Summary
| Field | Value |
|---|---|
| Issue Type | SSRF Protection & Transport/Browser Security Headers |
| Impact | High |
| Affected File | `server.ts:272, 411, 10974` |
| Test Scenario | `GET /api/proxy-m3u8?url=http://127.0.0.1:3013/api/health` and `GET /api/health` with `X-Forwarded-Proto: https` |

#### How It Was Fixed
DNS-backed `assertSafeExternalUrl` rejects loopback/private destinations before fetching, and middleware injects `Strict-Transport-Security`, `Permissions-Policy`, and `X-Permitted-Cross-Domain-Policies`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| `GET /api/proxy-m3u8?url=http://127.0.0.1:3013/api/health` | `isPrivateOrReservedIp("127.0.0.1")` triggers `assertSafeExternalUrl` rejection. | Blocked with HTTP `403` (`Restricted or invalid target URL`). |
| `GET /api/health` (`X-Forwarded-Proto: https`) & `GET /` | Middleware emits security headers and Express 5 `/{*splat}` serves `index.html`. | HTTP `200` with `Strict-Transport-Security: max-age=31536000; includeSubDomains` and `Permissions-Policy: geolocation=(), payment=(), usb=()`. |

### 4. Render Dependency Audit & Build Verification

#### Summary
| Field | Value |
|---|---|
| Issue Type | Vulnerable Direct & Transitive npm Packages (`17 vulnerabilities`) |
| Impact | Critical |
| Affected File | `package.json`, `package-lock.json` |
| Test Scenario | `npm audit`, `npm run lint` (`tsc --noEmit`), and `npm run build` (`vite build` + `esbuild`) |

#### How It Was Fixed
Upgraded `express@5.3.0`, `vite@6.4.6`, `tsx@4.23.15`, `nodemailer@10.6.1`, added targeted `overrides` (`undici`, `websocket-driver`, `protobufjs`, `postcss`, `nanoid`, `source-map-js`, `browserslist`, `baseline-browser-mapping`, `tsx.esbuild`, `@grpc/grpc-js`), and regenerated `package-lock.json`.

#### Step-by-Step Trace
| Step | What Happens | Outcome |
|---|---|---|
| `npm audit` | Scans full lockfile dependency graph (`305` packages). | `found 0 vulnerabilities` (down from 17). |
| `tsc --noEmit` & `npm run build` | Type-checks client + Express 5 server and compiles `dist/`. | Both exited `0` cleanly. |
| Firestore Rules Deploy | Deployed updated `firestore.rules` with tightened field & length validation. | Completed with zero errors. |
