# data-model.md

Entities:

- UserProfile

  - id: string (local installation identifier)
  - metadata: object

- ConversationSession

  - id: string
  - startedAt: ISO timestamp
  - messages: [Message]

- MemoryEntry

  - id: string
  - key: string
  - value: string
  - timestamp: ISO timestamp
  - metadata: {source?: string, tags?: string[]}
  - expiry?: ISO timestamp

- SearchResult

  - id: string
  - title: string
  - url: string
  - snippet: string
  - fetchedAt: ISO timestamp

- Message
  - id: string
  - role: enum {user, assistant, system}
  - text: string
  - timestamp: ISO timestamp
  - references?: {memoryId?: string, searchIds?: string[]}

Validation rules:

- MemoryEntry.value is required and non-empty.
- Expiry must be a valid ISO date if present, and expiry > timestamp.

State transitions:

- MemoryEntry: created -> active -> expired/deleted
