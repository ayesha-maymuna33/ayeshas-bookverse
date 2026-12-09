# Security Specification — Ayesha's BookVerse

## 1. Data Invariants
- **Poem Integrity**: Every document in `/poems/{poemId}` must be created and mutated only by the verified author/admin (`ayeshamaymuna33@gmail.com` with `email_verified == true` or listed in `/admins/{uid}`).
- **Public Draft Isolation**: Unauthenticated visitors and non-admin readers may `get` or `list` `/poems/{poemId}` **only** when `resource.data.status == 'published'`. Drafts (`status == 'draft'`) are readable solely by the author/admin.
- **Temporal & Ownership Immutability**: `authorId` and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must strictly equal `request.time`.
- **PII Isolation on Reader Notes**: `/notes/{noteId}` documents contain reader `email` and `message` PII. Visitors may `create` a strictly validated note without a login popup (enforcing `hasAll`, `hasOnly`, string bounds, valid language enum, and `createdAt == request.time`), `update` is permanently disabled (`false`), and **only** the verified author/admin (`ayeshamaymuna33@gmail.com`) may `get`, `list`, or `delete` notes. Non-admin users and visitors cannot read or list any submitted notes.
- **Strict Payload Keys & Bounds**: Every create and update enforces `keys().hasAll(...)`, `keys().hasOnly(...)`, `affectedKeys().hasOnly(...)`, string length bounds, and list size bounds (`lines.size() >= 1 && lines.size() <= 40`).

## 2. Adversarial Test Payloads ("Dirty Dozen")
1. **Unauthenticated Poem Create**: Anonymous client attempts `create` on `/poems/p1` -> `PERMISSION_DENIED`.
2. **Non-Admin Verified User Poem Create**: Verified user `other@example.com` attempts `create` on `/poems/p1` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: User with `email == 'ayeshamaymuna33@gmail.com'` and `email_verified == false` attempts `create` on `/poems/p1` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Create**: Admin sends `isSuperAdmin: true` in `/poems/p1` -> `PERMISSION_DENIED`.
5. **Immutable `authorId` Tampering on Update**: Admin attempts to change `authorId` during `update` on `/poems/p1` -> `PERMISSION_DENIED`.
6. **Client-Forged Timestamp**: Admin sends a backdated `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
7. **ID Poisoning**: Admin attempts `create` on `/poems/invalid$id!` -> `PERMISSION_DENIED`.
8. **Draft Exfiltration**: Unauthenticated visitor attempts `get` or `list` on `/poems/{id}` where `status == 'draft'` -> `PERMISSION_DENIED`.
9. **Oversized String Exhaustion**: Client sends `message` > 2000 chars or `title` > 120 chars -> `PERMISSION_DENIED`.
10. **PII Leak on Notes**: Visitor or non-admin user attempts `get` or `list` on `/notes/{noteId}` -> `PERMISSION_DENIED`.
11. **Note Tampering / Shadow Field Injection**: Client attempts `update` on `/notes/n1` or injects extra fields on `create` -> `PERMISSION_DENIED`.
12. **Self-Assigned Admin Escalation**: Non-admin user attempts `create` on `/admins/{uid}` -> `PERMISSION_DENIED`.
