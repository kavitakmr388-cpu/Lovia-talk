# LOVIA Talk — Firestore Security Specification

## 1. Data Invariants
1. **Strict PII Isolation**: No email addresses, phone numbers, or real identities may exist in `/stories/{storyId}` or `/users/{userId}`. PII is stored exclusively in `/users/{userId}/private/info` and readable/writable only by `request.auth.uid == userId`.
2. **Author Integrity**: A story's `authorId` must always equal `request.auth.uid` on creation and remain immutable forever.
3. **Zero Unverified Writes**: All Firestore write operations require an authenticated, email-verified user (`request.auth != null && request.auth.token.email_verified == true`).
4. **No Self-Granted Paid Tiers**: Users cannot assign themselves a paid/premium `membershipTier`; only `'free'` is permitted on client writes.
5. **Temporal Integrity**: `createdAt` and `updatedAt` must strictly equal `request.time`.
6. **Atomic Appreciation Sync**: Incrementing or decrementing `likesCount` by a non-author requires an atomic batch modifying `users/{uid}/likes/{storyId}` verified via `existsAfter` / `!existsAfter`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Identity Spoofing on Story Create**: `{ authorId: "victim_uid", title: "Test", ... }` signed in as `attacker_uid`.
2. **Shadow Field Injection on Story Create**: `{ ...validStory, isFeatured: true, role: "admin" }`.
3. **PII Leak Read**: Reading `/users/victim_uid/private/info` while signed in as `attacker_uid`.
4. **Profile Tier Escalation**: Updating `/users/attacker_uid` with `{ membershipTier: "premium" }`.
5. **ID Poisoning**: Creating `/stories/${"A".repeat(200)}` with oversized or invalid characters in document ID.
6. **Oversized Content Exhaustion**: Creating `/stories/s1` with `content` length > 6000 characters.
7. **Timestamp Forgery**: Creating `/stories/s1` with client-supplied `createdAt` instead of `request.time`.
8. **Immutable Author Hijack**: Updating `/stories/s1` to change `authorId` or `createdAt`.
9. **Arbitrary Likes Inflation**: Updating `/stories/s1` `likesCount` from `5` to `999` without atomic delta +/-1 and matching like doc.
10. **Draft Scraping via List**: Querying `/stories` where `status == "draft"` as a non-author.
11. **Unverified Email Write**: Creating `/stories/s1` when `request.auth.token.email_verified == false`.
12. **Other User's Bookmark Tampering**: Writing `/users/victim_uid/bookmarks/s1` as `attacker_uid`.
