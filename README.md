# Tidy AI

A prototype for keeping AI conversations organized without interrupting the flow of asking a question.

## The problem

Tidy AI started with a personal frustration: I often struggled to find conversations I had already given useful context to. When I spoke to others, I heard a similar concern. Instead of continuing an existing conversation, people sometimes start over and repeat the work of providing context, or spend time searching for the right chat.

I wanted to explore how an AI chat interface could make conversations easier to find later, without making users organize everything before they can ask a question.

## Who it's for

People who use AI chats for different ongoing projects as well as quick, one-off questions, and want to return to the right conversation without rebuilding its context.

## Design approach

I designed the experience in Figma and implemented the interaction as a React prototype. My goal was to keep the familiar prompt-first experience while making organization available when it's useful.

I considered adding a separate destination-selection screen between writing a prompt and opening the chat. Although that would make organization explicit, it would also add another step to every conversation. Instead, I chose an optional **Keep it tidy** button and a dynamic card that appears while the user types.

The card brings the destination decision into the existing flow:

- **Projects:** suggest an existing matching project or let the user create one.
- **Temporary chats:** provide a place for short-lived conversations that don't need a permanent home.
- **Other conversations:** keep general or uncategorized chats accessible without requiring a project.

When there's a match, the prototype selects the first matching project. A selected project stays selected while it remains a match; otherwise, the first match is selected, or Other conversations if there are no matches. Explicitly selected non-project destinations and new projects stay selected while typing. With Keep it tidy disabled, a new conversation also goes to Other conversations, without showing the destination card.

## Try the prototype locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000).

1. Turn on **Keep it tidy** and type a prompt containing `travel`.
2. After the simulated search, review the suggested project or choose another destination. You can also create a new project.
3. Send the prompt to see the conversation added to the sidebar.
4. Start a new chat with Keep it tidy turned off to see the default flow.

On mobile, use the navigation button to open the sidebar over the page.

## Deployment

GitHub Pages is built and deployed automatically when changes are pushed to
`main`. In the repository's **Settings → Pages**, set the source to **GitHub
Actions**. The site is published at
https://barisarabasuren.github.io/tidy-ai/.

## Implementation and limitations

This is a frontend prototype built with React, TypeScript, CSS, and Ant Design, not a production AI chat service.

- Projects and existing conversations use mock data. Matching is based on predefined keywords and project names, not AI or semantic search. The loading delay is simulated, and the first match is selected rather than ranked by relevance.
- Responses are predefined; no AI model, backend, authentication, or real chat service is connected. The conversation composer is currently read-only.
- New chats and projects are held in memory and are lost on refresh.
- Temporary chats represent the intended short-lived conversation experience. Automatic archiving or deletion is not implemented.
- Further work is needed to validate the experience with users and improve persistence, accessibility, responsive behavior, and test coverage.
