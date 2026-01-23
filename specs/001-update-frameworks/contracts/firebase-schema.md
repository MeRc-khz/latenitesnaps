# Firebase Realtime Database Schema

**Location**: `specs/001-update-frameworks/contracts/firebase-schema.md`
**Type**: NoSQL (JSON Tree)

## Paths

### Users
Path: `/users/{uid}`
Access: Read/Write by owner (authenticated).

```json
{
  "userNick": "user@example.com",
  "isOnline": true,
  "avatarUrl": "https://...",
  "desc": "Status message",
  "msg_token": "fcm_token_...",
  "contacts": []
}
```

### Conversation
Path: `/convo`
Access: Read/Write by authenticated users.

```json
{
  "{messageId}": {
    "msg": "Hello world",
    "user": "user@example.com",
    "group": "winners"
  }
}
```

## Security Rules (Implicit Requirements)
- Users can only edit their own profile at `/users/{uid}`.
- Any authenticated user can read profiles? (Needs verification in implementation).
- Any authenticated user can append to `/convo`.
