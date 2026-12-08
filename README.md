# Bulk Delete Inbox UI Upgrade

A responsive reconstruction of the **BULK DELETE INBOX UI UPGRADE** shown in the supplied 13.17-second video.

## Video UI recreated

### Basic Delete UI
- Inbox heading and message count
- Select All checkbox
- Message checkboxes
- Sender avatar, name, preview and time
- Delete Selected button (disabled until a message is selected)

### Premium Delete UI
- Purple inbox icon and message count
- Select All control with custom checkbox styling
- Three sample messages: Arjun Verma, Sneha Sharma and Rahul Verma
- Selected row highlighting
- Purple gradient action bar
- Delete Selected counter
- Undo action

## Implemented interactions
- Select individual messages in either inbox.
- Select All / deselect all.
- Live selected count and message count updates.
- Delete selected messages with a short slide/fade removal animation.
- Premium Undo restores deleted messages in their original order.
- Basic and Premium inboxes operate independently.
- Empty-inbox state when all messages are removed.
- Accessible labels, live status messages and responsive layout.

## Run locally
No dependencies or build process required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
bulk-delete-inbox-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
└── README.md
```

## Source fidelity
The video visibly shows the heading, Basic and Premium inbox cards, select-all checkboxes, sender rows, delete action bars, Undo control, custom purple checkbox styles and JavaScript removal animation. The implementation follows those visible elements and interaction patterns. The small source-code panels are not legible enough for reliable full line-by-line transcription; this is a complete runnable reconstruction, not a byte-for-byte copy. Messages are sample local UI data; no email provider or backend is connected.
