---
name: replace-link
description: Find and replace a specified website link in the GreenYP project while preserving unrelated URLs and navigation behavior.
---

# Replace a link

Use this skill when asked to change a link or its destination in this website.

1. Establish the exact existing destination, replacement destination, and intended scope. Ask for missing information or clarification if multiple matches have different purposes and the intended scope is unclear.
2. Search the project for the literal existing destination. Check relevant React/TypeScript components and data in `src`, as well as `public`, `index.html`, and documentation when the request covers them. Inspect each match in context, including `href`, React Router `to`, and links stored in data or built from variables.
3. Change only the requested destinations at their source. Preserve link text, query strings, fragments, routing conventions, and external-link attributes unless the request specifies otherwise. Do not blindly replace API hosts, authentication settings, image URLs, generated files, or unrelated occurrences. If a link comes from an API or external content rather than this repository, explain where it must be changed.
4. Search again for the old destination within the requested scope and review the diff. Explain any intentional remaining matches. For application code changes, run an appropriate check such as `npm run build`; report any failures. For documentation-only changes, review the edited text instead.
5. Summarize the changed locations and verification performed. Never claim a destination is reachable unless it was actually checked.