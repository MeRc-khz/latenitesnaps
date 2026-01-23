# Data Model: Latenitesnaps

## Overview
The application uses Firebase Realtime Database (RTDB) for storing user profiles and chat messages.

## Entities

### User Profile
Stored at `/users/{uid}`.

| Field | Type | Description |
|-------|------|-------------|
| `userNick` | String | Display name (defaults to email). |
| `isOnline` | Boolean | Online status. |
| `avatarUrl` | String | URL to user's avatar image. |
| `desc` | String | User's status message/description. |
| `msg_token` | String | Firebase Messaging token (FCM). |
| `contacts` | Array | List of contact IDs (structure needs verification, currently initialized as empty array). |

### Chat Message
Stored at `/convo/{messageId}`.

| Field | Type | Description |
|-------|------|-------------|
| `msg` | String | The text content of the message. |
| `user` | String | The nickname of the sender. |
| `group` | String | The chat group identifier (e.g., 'winners'). |

## State Management (Frontend)
- **AuthContext**: Manages `currentUser` (Firebase Auth Object).
- **UserContext**: Manages `profile` (synced with RTDB).
- **ChatContext**: Manages `chatMessages` (Map of ID -> Message) synced with RTDB.
