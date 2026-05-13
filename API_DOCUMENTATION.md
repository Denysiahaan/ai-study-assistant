# API Documentation

This document describes the internal APIs and utilities used in the AI-Powered Study Assistant.

## Table of Contents

1. [Storage API](#storage-api)
2. [AI Service API](#ai-service-api)
3. [System Prompt API](#system-prompt-api)
4. [Component APIs](#component-apis)

---

## Storage API

Location: `src/utils/storage.js`

### Overview
Manages all LocalStorage operations for conversations and settings.

### Storage Keys
```javascript
{
  CONVERSATIONS: 'study_assistant_conversations',
  CURRENT_CHAT: 'study_assistant_current_chat',
  SETTINGS: 'study_assistant_settings',
}
```

### Functions

#### `getConversations()`
Retrieves all conversations from LocalStorage.

**Returns**: `Array<Conversation>`

**Example**:
```javascript
const conversations = getConversations();
// Returns: [{ id, title, subject, mode, messages, createdAt, updatedAt }, ...]
```

---

#### `saveConversations(conversations)`
Saves all conversations to LocalStorage.

**Parameters**:
- `conversations` (Array): Array of conversation objects

**Returns**: `void`

**Example**:
```javascript
saveConversations([
  { id: '1', title: 'Math Help', messages: [...] }
]);
```

---

#### `getConversation(id)`
Retrieves a specific conversation by ID.

**Parameters**:
- `id` (string): Conversation ID

**Returns**: `Conversation | undefined`

**Example**:
```javascript
const conv = getConversation('1234567890');
```

---

#### `createConversation(subject, mode)`
Creates a new conversation.

**Parameters**:
- `subject` (string): Subject area (default: 'General')
- `mode` (string): Study mode (default: 'explain')

**Returns**: `Conversation`

**Example**:
```javascript
const newConv = createConversation('mathematics', 'quiz');
// Returns: { id, title: 'New Chat', subject, mode, messages: [], ... }
```

---

#### `updateConversation(id, updates)`
Updates an existing conversation.

**Parameters**:
- `id` (string): Conversation ID
- `updates` (object): Fields to update

**Returns**: `Conversation | null`

**Example**:
```javascript
updateConversation('123', { 
  title: 'Updated Title',
  subject: 'physics' 
});
```

---

#### `deleteConversation(id)`
Deletes a conversation.

**Parameters**:
- `id` (string): Conversation ID

**Returns**: `void`

**Example**:
```javascript
deleteConversation('123');
```

---

#### `addMessage(conversationId, message)`
Adds a message to a conversation.

**Parameters**:
- `conversationId` (string): Conversation ID
- `message` (object): Message object with `role` and `content`

**Returns**: `void`

**Example**:
```javascript
addMessage('123', {
  role: 'user',
  content: 'What is calculus?'
});
```

---

#### `getCurrentChatId()`
Gets the currently active chat ID.

**Returns**: `string | null`

**Example**:
```javascript
const currentId = getCurrentChatId();
```

---

#### `setCurrentChatId(id)`
Sets the currently active chat ID.

**Parameters**:
- `id` (string): Conversation ID

**Returns**: `void`

**Example**:
```javascript
setCurrentChatId('123');
```

---

#### `getSettings()`
Retrieves user settings.

**Returns**: `Object`

**Example**:
```javascript
const settings = getSettings();
// Returns: { theme: 'light' | 'dark' }
```

---

#### `saveSettings(settings)`
Saves user settings.

**Parameters**:
- `settings` (object): Settings object

**Returns**: `void`

**Example**:
```javascript
saveSettings({ theme: 'dark' });
```

---

#### `searchConversations(query)`
Searches conversations by title or content.

**Parameters**:
- `query` (string): Search query

**Returns**: `Array<Conversation>`

**Example**:
```javascript
const results = searchConversations('calculus');
```

---

#### `renameConversation(id, newTitle)`
Renames a conversation.

**Parameters**:
- `id` (string): Conversation ID
- `newTitle` (string): New title

**Returns**: `void`

**Example**:
```javascript
renameConversation('123', 'Calculus Study');
```

---

## AI Service API

Location: `src/services/aiService.js`

### Overview
Handles communication with the OpenAI API.

### Configuration
```javascript
const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;
const API_URL = 'https://api.openai.com/v1/chat/completions';
```

### Functions

#### `generateAIResponse(messages, subject, mode)`
Generates an AI response using OpenAI API.

**Parameters**:
- `messages` (Array): Array of message objects
- `subject` (string): Subject area
- `mode` (string): Study mode

**Returns**: `Promise<Object>`

**Response Object**:
```javascript
{
  content: string,      // AI response text
  usage: {
    promptTokens: number,
    completionTokens: number,
    totalTokens: number
  }
}
```

**Example**:
```javascript
const response = await generateAIResponse(
  [{ role: 'user', content: 'Explain calculus' }],
  'mathematics',
  'explain'
);
console.log(response.content);
```

**Error Handling**:
```javascript
try {
  const response = await generateAIResponse(...);
} catch (error) {
  console.error('AI Error:', error.message);
}
```

---

#### `estimateTokens(text)`
Estimates token count for text.

**Parameters**:
- `text` (string): Text to estimate

**Returns**: `number`

**Example**:
```javascript
const tokens = estimateTokens('Hello, world!');
// Returns: ~4 (rough estimate)
```

---

#### `calculateConversationTokens(messages)`
Calculates total tokens in a conversation.

**Parameters**:
- `messages` (Array): Array of message objects

**Returns**: `number`

**Example**:
```javascript
const total = calculateConversationTokens([
  { role: 'user', content: 'Hello' },
  { role: 'assistant', content: 'Hi there!' }
]);
```

---

## System Prompt API

Location: `src/utils/systemPrompt.js`

### Overview
Generates dynamic system prompts based on subject and mode.

### Constants

#### `BASE_PROMPT`
Base instruction for the AI tutor.

```javascript
"You are an expert academic tutor. Explain concepts clearly and step-by-step using simple language. Be accurate, encouraging, and educational."
```

#### `MODE_PROMPTS`
Mode-specific instructions.

```javascript
{
  explain: "Provide detailed explanations...",
  quiz: "Generate 5 practice questions...",
  summary: "Create concise bullet-point summaries..."
}
```

#### `SUBJECT_PROMPTS`
Subject-specific instructions.

```javascript
{
  mathematics: "Include formulas, step-by-step solutions...",
  programming: "Include code examples...",
  database: "Include SQL examples...",
  // ... more subjects
}
```

### Functions

#### `generateSystemPrompt(subject, mode)`
Generates a complete system prompt.

**Parameters**:
- `subject` (string): Subject area
- `mode` (string): Study mode

**Returns**: `string`

**Example**:
```javascript
const prompt = generateSystemPrompt('mathematics', 'explain');
// Returns: Combined base + mode + subject prompts
```

---

#### `getSubjects()`
Returns available subjects.

**Returns**: `Array<Object>`

**Response**:
```javascript
[
  { value: 'mathematics', label: 'Mathematics', icon: '📐' },
  { value: 'programming', label: 'Programming', icon: '💻' },
  // ... more subjects
]
```

**Example**:
```javascript
const subjects = getSubjects();
subjects.forEach(s => console.log(s.label));
```

---

#### `getModes()`
Returns available study modes.

**Returns**: `Array<Object>`

**Response**:
```javascript
[
  { 
    value: 'explain', 
    label: 'Explain Mode', 
    icon: '💡',
    description: 'Get detailed explanations'
  },
  // ... more modes
]
```

**Example**:
```javascript
const modes = getModes();
modes.forEach(m => console.log(m.label));
```

---

## Component APIs

### Sidebar Component

Location: `src/components/Sidebar.jsx`

**Props**:
```javascript
{
  conversations: Array<Conversation>,
  currentChatId: string,
  onNewChat: () => void,
  onSelectChat: (id: string) => void,
  onDeleteChat: (id: string) => void,
  onRenameChat: (id: string, newTitle: string) => void,
  onExportChat: (id: string) => void,
  theme: 'light' | 'dark',
  onToggleTheme: () => void,
}
```

**Example**:
```jsx
<Sidebar
  conversations={conversations}
  currentChatId={currentId}
  onNewChat={handleNewChat}
  onSelectChat={handleSelectChat}
  onDeleteChat={handleDeleteChat}
  onRenameChat={handleRenameChat}
  onExportChat={handleExportChat}
  theme={theme}
  onToggleTheme={handleToggleTheme}
/>
```

---

### ChatWindow Component

Location: `src/components/ChatWindow.jsx`

**Props**:
```javascript
{
  messages: Array<Message>,
  isLoading: boolean,
}
```

**Message Object**:
```javascript
{
  role: 'user' | 'assistant',
  content: string,
  timestamp: string (ISO 8601)
}
```

**Example**:
```jsx
<ChatWindow
  messages={[
    { role: 'user', content: 'Hello', timestamp: '...' },
    { role: 'assistant', content: 'Hi!', timestamp: '...' }
  ]}
  isLoading={false}
/>
```

---

### ChatInput Component

Location: `src/components/ChatInput.jsx`

**Props**:
```javascript
{
  onSend: (message: string) => void,
  disabled: boolean,
}
```

**Example**:
```jsx
<ChatInput
  onSend={(msg) => console.log('Sending:', msg)}
  disabled={isLoading}
/>
```

---

### MessageBubble Component

Location: `src/components/MessageBubble.jsx`

**Props**:
```javascript
{
  message: {
    role: 'user' | 'assistant',
    content: string
  }
}
```

**Example**:
```jsx
<MessageBubble
  message={{
    role: 'user',
    content: 'What is React?'
  }}
/>
```

---

### SubjectSelector Component

Location: `src/components/SubjectSelector.jsx`

**Props**:
```javascript
{
  value: string,
  onChange: (newSubject: string) => void,
}
```

**Example**:
```jsx
<SubjectSelector
  value="mathematics"
  onChange={(subject) => console.log('Selected:', subject)}
/>
```

---

### ModeSelector Component

Location: `src/components/ModeSelector.jsx`

**Props**:
```javascript
{
  value: string,
  onChange: (newMode: string) => void,
}
```

**Example**:
```jsx
<ModeSelector
  value="explain"
  onChange={(mode) => console.log('Selected:', mode)}
/>
```

---

## Data Types

### Conversation Type
```typescript
interface Conversation {
  id: string;
  title: string;
  subject: string;
  mode: string;
  messages: Message[];
  createdAt: string;  // ISO 8601
  updatedAt: string;  // ISO 8601
}
```

### Message Type
```typescript
interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;  // ISO 8601
}
```

### Settings Type
```typescript
interface Settings {
  theme: 'light' | 'dark';
}
```

### AI Response Type
```typescript
interface AIResponse {
  content: string;
  usage: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
}
```

---

## Error Handling

### Storage Errors
```javascript
try {
  const conversations = getConversations();
} catch (error) {
  console.error('Storage error:', error);
  // Returns empty array on error
}
```

### API Errors
```javascript
try {
  const response = await generateAIResponse(...);
} catch (error) {
  if (error.message.includes('API key')) {
    // Handle API key error
  } else if (error.message.includes('status')) {
    // Handle HTTP error
  } else {
    // Handle other errors
  }
}
```

---

## Best Practices

### 1. Always Check for Null
```javascript
const conv = getConversation(id);
if (conv) {
  // Use conversation
}
```

### 2. Handle Async Errors
```javascript
try {
  await generateAIResponse(...);
} catch (error) {
  // Show user-friendly error
}
```

### 3. Validate Input
```javascript
if (message.trim()) {
  addMessage(id, { role: 'user', content: message.trim() });
}
```

### 4. Update UI After Storage Changes
```javascript
deleteConversation(id);
setConversations(getConversations()); // Refresh UI
```

---

## Environment Variables

### Required
- `VITE_OPENAI_API_KEY`: OpenAI API key

### Optional
None currently, but can be extended.

---

## Rate Limiting

The OpenAI API has rate limits. Consider:
- Implementing request queuing
- Adding retry logic
- Showing rate limit errors to users

---

## Security Considerations

1. **API Key**: Never commit `.env` file
2. **Input Validation**: Sanitize user input
3. **XSS Prevention**: React handles this automatically
4. **LocalStorage**: Data is client-side only

---

## Performance Tips

1. **Debounce Search**: Avoid excessive filtering
2. **Lazy Load**: Load conversations on demand
3. **Memoization**: Use React.memo for expensive components
4. **Virtual Scrolling**: For very long message lists

---

## Testing

### Unit Test Example
```javascript
import { estimateTokens } from './aiService';

test('estimates tokens correctly', () => {
  expect(estimateTokens('test')).toBe(1);
  expect(estimateTokens('hello world')).toBe(3);
});
```

### Integration Test Example
```javascript
import { createConversation, getConversation } from './storage';

test('creates and retrieves conversation', () => {
  const conv = createConversation('math', 'explain');
  const retrieved = getConversation(conv.id);
  expect(retrieved.id).toBe(conv.id);
});
```

---

**For more information, see the main README.md and FEATURES.md files.**
