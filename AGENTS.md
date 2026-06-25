# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v55.0.0/ before writing any code.

## Expo MCP

- Remote MCP server at `https://mcp.expo.dev/mcp` is configured in opencode.jsonc.
- Local capabilities (screenshots, tap automation, devtools) require dev server running with MCP flag:
  ```
  npm run start:mcp
  ```

Reconnect/re-auth MCP after starting/stopping dev server.

## Learning Mode

This is a guided learning project. User writes the code. Agent:
- Explains concepts and architecture
- Suggests file structure and patterns
- Answers "what does X mean?" questions
- Does NOT write implementation code unless explicitly asked
- Provides final reference code only when user says "give me the final code"
