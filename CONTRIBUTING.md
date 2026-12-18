# Contributing to Zumpo/n8n-workflows

Thank you for contributing a workflow template to the Zumpo n8n community library!

## Folder Structure

Place new workflows inside the matching category directory:

- `workflows/publishing/`
- `workflows/crm-and-leads/`
- `workflows/commerce-and-capi/`
- `workflows/inbox-and-reviews/`
- `workflows/ai-agents/`

Use lowercase kebab-case filenames ending in `.json` (for example, `workflows/publishing/rss-to-bluesky.json`).

## Workflow Quality Rules

Before opening a pull request, make sure your workflow meets every requirement:

1. **Valid n8n export**: Must include `name`, `nodes`, `connections`, `active: false`, `settings: { "executionOrder": "v1" }`, and `pinData: {}`.
2. **Embedded Setup Guide Sticky Note**: Include at least one `n8n-nodes-base.stickyNote` node explaining prerequisites, required credentials, and placeholders to replace.
3. **Official Zumpo node**: Use `n8n-nodes-zumpo.zumpo` and/or `n8n-nodes-zumpo.zumpoTrigger` with real resources, operations, and parameters.
4. **Placeholder credentials & IDs only**:
   - Use `YOUR_ZUMPO_API_CREDENTIAL_ID` for credential IDs.
   - Use `YOUR_ZUMPO_PROFILE_ID`, `YOUR_INSTAGRAM_ACCOUNT_ID`, etc. for IDs.
   - Never commit API keys, OAuth tokens, webhook secrets, or real customer domains/emails.
5. **Clean canvas & full wiring**: No overlapping node positions, no duplicate node IDs or names, and no disconnected non-sticky nodes.
6. **ASCII-only JSON**: Keep workflow JSON strictly printable ASCII so imports behave identically across operating systems.
7. **Update indexes**: Add your workflow to `CATALOG.json` and the matching category table in `README.md`.

## Local Validation

Run the built-in validator before opening a PR:

```bash
node scripts/validate.mjs
```
