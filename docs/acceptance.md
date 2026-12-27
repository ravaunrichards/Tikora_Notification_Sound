# Notification sound acceptance

- Distinguish message, mention, live, creator, gift, reminder, and safety-critical categories.
- Global mute, per-category mute, volume, quiet hours, and chosen sound preferences must be respected.
- Notification playback is never a substitute for the visible notification or accessibility announcement.
- Avoid duplicate playback when events are retried; event IDs should be idempotent in the consuming app.
- All audio assets are original, tested at safe loudness, short, and clearly licensed.
- Catalog entries stay `planned` until actual files are committed and QA passes.
- Host app integration must use existing TIKORA account/session and notification event system.
