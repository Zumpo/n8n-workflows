# Zumpo n8n Workflows

30 ready-to-import [n8n](https://n8n.io) workflow templates powered by the official [`n8n-nodes-zumpo`](https://www.npmjs.com/package/n8n-nodes-zumpo) community node. Automate multi-platform social publishing, unified inbox & review triage, CRM lead capture, server-side Conversions API (CAPI) deduplication, and AI agent watchdogs through one API.

Every workflow JSON in this repository includes:
- An embedded **Setup Guide** Sticky Note with step-by-step instructions
- Verified `n8n-nodes-zumpo` node resources, operations, and parameters
- Zero hardcoded API keys, secrets, or customer domains

## Quick Install: `n8n-nodes-zumpo`

### Option 1: n8n Community Nodes UI (Recommended)

1. Open your n8n instance and go to **Settings -> Community Nodes**.
2. Click **Install** and enter `n8n-nodes-zumpo`.
3. Confirm the installation and restart n8n if prompted.
4. Go to **Credentials -> New -> Zumpo API**, paste your Zumpo API key, and keep the default base URL (`https://api.zumpo.io/v1`).

### Option 2: npm (Self-Hosted / Custom Docker)

```bash
npm install n8n-nodes-zumpo
```

## Import Any Workflow in 10 Seconds

### Import from URL (Fastest)

1. Click any **Raw JSON** link in the directory below and copy the URL.
2. In n8n, create a new workflow, open the **...** menu in the top-right corner, and choose **Import from URL...**.
3. Paste the raw GitHub URL, select your **Zumpo API** credential on each Zumpo node, and replace placeholder IDs (such as `YOUR_ZUMPO_PROFILE_ID` or `YOUR_INSTAGRAM_ACCOUNT_ID`).

### Import from File

1. Clone this repository or download any `.json` file from `workflows/`.
2. In n8n, open the **...** menu in the top-right corner and choose **Import from File...**.
3. Follow the embedded Sticky Note instructions, run one test execution, and activate the workflow.

## Workflow Directory (30 Workflows)

Machine-readable index: [`CATALOG.json`](./CATALOG.json)

### Publishing (10)

Automated multi-platform publishing, media preparation, queue scheduling, and RSS/CMS syndication.

| Workflow | Trigger | Platforms | Raw Download | Interactive Guide |
| --- | --- | --- | --- | --- |
| [Auto-publish videos from Google Drive to Instagram Reels & TikTok](./workflows/publishing/google-drive-to-instagram-reels.json) | Google Drive (File Created) | Instagram, TikTok | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/google-drive-to-instagram-reels.json) | [Guide](https://zumpo.io/templates/n8n-google-drive-to-instagram-reels) |
| [Auto-post RSS feed articles to LinkedIn and X](./workflows/publishing/rss-to-linkedin-and-x.json) | RSS Feed (Hourly Poll) | LinkedIn, X (Twitter) | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/rss-to-linkedin-and-x.json) | [Guide](https://zumpo.io/templates/n8n-rss-to-linkedin-and-x) |
| [Cross-post new YouTube videos to X, LinkedIn, Bluesky, and Threads](./workflows/publishing/youtube-upload-to-social-crosspost.json) | RSS Feed (YouTube Channel) | YouTube, X (Twitter), LinkedIn, Bluesky, Threads | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/youtube-upload-to-social-crosspost.json) | [Guide](https://zumpo.io/templates/n8n-youtube-upload-to-social-crosspost) |
| [Schedule a month of multi-platform posts from Google Sheets](./workflows/publishing/google-sheets-bulk-social-scheduler.json) | Schedule (Weekly) | Instagram, LinkedIn, X (Twitter), Facebook | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/google-sheets-bulk-social-scheduler.json) | [Guide](https://zumpo.io/templates/n8n-google-sheets-bulk-social-scheduler) |
| [Publish faceless AI videos to TikTok, Reels, and YouTube Shorts](./workflows/publishing/faceless-ai-video-tiktok-reels-shorts.json) | Webhook (Video Render Complete) | TikTok, Instagram, YouTube | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/faceless-ai-video-tiktok-reels-shorts.json) | [Guide](https://zumpo.io/templates/faceless-ai-video-tiktok-reels-shorts) |
| [Publish approved Airtable rows into Zumpo queues](./workflows/publishing/airtable-to-multi-platform-queue.json) | Airtable Trigger (Updated Record) | LinkedIn, X (Twitter), Instagram, Facebook | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/airtable-to-multi-platform-queue.json) | [Guide](https://zumpo.io/templates/make-airtable-to-multi-platform-queue) |
| [Share new WordPress posts across LinkedIn, Facebook, and X](./workflows/publishing/wordpress-blog-to-social-threads.json) | Webhook (WordPress Post Published) | WordPress, LinkedIn, Facebook, X (Twitter) | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/wordpress-blog-to-social-threads.json) | [Guide](https://zumpo.io/templates/make-wordpress-blog-to-social-threads) |
| [Publish new WooCommerce products as Pinterest pins](./workflows/publishing/woocommerce-product-to-pinterest-pins.json) | Webhook (WooCommerce Product Created) | WooCommerce, Pinterest | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/woocommerce-product-to-pinterest-pins.json) | [Guide](https://zumpo.io/templates/make-woocommerce-product-to-pinterest-pins) |
| [Publish ready Notion calendar items to Instagram, LinkedIn, and Threads](./workflows/publishing/notion-content-calendar-to-social.json) | Notion Trigger (Page Updated) | Instagram, LinkedIn, Threads | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/notion-content-calendar-to-social.json) | [Guide](https://zumpo.io/templates/zapier-notion-content-calendar-to-social) |
| [Syndicate RSS newsletter issues to Bluesky and Mastodon](./workflows/publishing/rss-newsletter-to-bluesky-and-mastodon.json) | RSS Feed (Newsletter Poll) | Bluesky, Mastodon | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/publishing/rss-newsletter-to-bluesky-and-mastodon.json) | [Guide](https://zumpo.io/templates/zapier-rss-newsletter-to-bluesky-and-mastodon) |

### CRM & Leads (5)

Real-time lead capture from social ads, comments, and forms synced directly into CRMs and WhatsApp.

| Workflow | Trigger | Platforms | Raw Download | Interactive Guide |
| --- | --- | --- | --- | --- |
| [Sync Meta Lead Ads directly to HubSpot CRM contacts](./workflows/crm-and-leads/meta-lead-ads-to-hubspot-crm.json) | Zumpo Trigger (lead.received) | Facebook, Instagram, HubSpot | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/crm-and-leads/meta-lead-ads-to-hubspot-crm.json) | [Guide](https://zumpo.io/templates/n8n-meta-lead-ads-to-hubspot-crm) |
| [Convert Instagram keyword comments into private DMs and CRM leads](./workflows/crm-and-leads/instagram-comment-keyword-to-dm-crm.json) | Zumpo Trigger (comment.received) | Instagram, HubSpot, GoHighLevel | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/crm-and-leads/instagram-comment-keyword-to-dm-crm.json) | [Guide](https://zumpo.io/templates/instagram-comment-keyword-to-dm-crm) |
| [Log inbound WhatsApp Cloud messages as Zoho CRM activities](./workflows/crm-and-leads/whatsapp-inbound-to-zoho-crm.json) | Zumpo Trigger (message.received) | WhatsApp, Zoho CRM | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/crm-and-leads/whatsapp-inbound-to-zoho-crm.json) | [Guide](https://zumpo.io/templates/make-whatsapp-inbound-to-zoho-crm) |
| [Route TikTok ad leads into Pipedrive CRM pipelines](./workflows/crm-and-leads/tiktok-lead-to-pipedrive-deal.json) | Zumpo Trigger (lead.received) | TikTok Ads, Pipedrive | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/crm-and-leads/tiktok-lead-to-pipedrive-deal.json) | [Guide](https://zumpo.io/templates/make-tiktok-lead-to-pipedrive-deal) |
| [Capture Typeform leads into GoHighLevel and trigger WhatsApp follow-up](./workflows/crm-and-leads/typeform-lead-to-crm-and-whatsapp.json) | Webhook (Typeform Entry) | GoHighLevel, WhatsApp | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/crm-and-leads/typeform-lead-to-crm-and-whatsapp.json) | [Guide](https://zumpo.io/templates/zapier-typeform-lead-to-crm-and-whatsapp) |

### Commerce & CAPI (5)

Server-side Conversions API (CAPI) deduplication and e-commerce order notifications across ad networks.

| Workflow | Trigger | Platforms | Raw Download | Interactive Guide |
| --- | --- | --- | --- | --- |
| [Send WhatsApp order confirmations from Shopify webhooks](./workflows/commerce-and-capi/shopify-order-to-whatsapp-notification.json) | Webhook (Shopify orders/create) | Shopify, WhatsApp | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/commerce-and-capi/shopify-order-to-whatsapp-notification.json) | [Guide](https://zumpo.io/templates/n8n-shopify-order-to-whatsapp-notification) |
| [Send server-side Shopify purchases to Meta & TikTok Conversions API](./workflows/commerce-and-capi/shopify-purchase-to-meta-capi.json) | Webhook (Shopify orders/paid) | Shopify, Facebook, TikTok Ads | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/commerce-and-capi/shopify-purchase-to-meta-capi.json) | [Guide](https://zumpo.io/templates/n8n-shopify-purchase-to-meta-capi) |
| [Forward Shopify orders to Meta, Google, TikTok & Snap CAPI](./workflows/commerce-and-capi/shopify-order-4x-capi-deduplication.json) | Webhook (Shopify orders/paid) | Shopify, Facebook, Google Ads, TikTok Ads, Snapchat Ads | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/commerce-and-capi/shopify-order-4x-capi-deduplication.json) | [Guide](https://zumpo.io/templates/shopify-order-4x-capi-deduplication) |
| [Push Salesforce or Pipedrive closed-won deals to Meta & CM360 CAPI](./workflows/commerce-and-capi/crm-deal-won-to-conversions-api.json) | Webhook (CRM Deal Closed-Won) | Salesforce, Pipedrive, Facebook, CM360 | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/commerce-and-capi/crm-deal-won-to-conversions-api.json) | [Guide](https://zumpo.io/templates/make-crm-deal-won-to-conversions-api) |
| [Forward Stripe paid invoices to Meta and Microsoft Ads Conversions API](./workflows/commerce-and-capi/stripe-invoice-paid-to-capi.json) | Webhook (Stripe invoice.paid) | Stripe, Facebook, Microsoft Ads | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/commerce-and-capi/stripe-invoice-paid-to-capi.json) | [Guide](https://zumpo.io/templates/zapier-stripe-invoice-paid-to-capi) |

### Inbox & Reviews (4)

Unified social DM, comment-to-DM, and Google Business Profile review routing with optional AI drafts and Slack approval.

| Workflow | Trigger | Platforms | Raw Download | Interactive Guide |
| --- | --- | --- | --- | --- |
| [Trigger private Instagram DM replies from keyword comments](./workflows/inbox-and-reviews/instagram-comment-to-dm-automation.json) | Zumpo Trigger (comment.received) | Instagram | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/inbox-and-reviews/instagram-comment-to-dm-automation.json) | [Guide](https://zumpo.io/templates/n8n-instagram-comment-to-dm-automation) |
| [Route new Google Business reviews and social DMs to Slack](./workflows/inbox-and-reviews/inbox-reviews-to-slack-alert.json) | Zumpo Trigger (review.new, message.received) | Google Business, Instagram, Slack | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/inbox-and-reviews/inbox-reviews-to-slack-alert.json) | [Guide](https://zumpo.io/templates/n8n-inbox-reviews-to-slack-alert) |
| [Draft Claude replies for low-star Google reviews with Slack approval](./workflows/inbox-and-reviews/google-business-negative-review-slack-ai-reply.json) | Zumpo Trigger (review.new) | Google Business, Slack | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/inbox-and-reviews/google-business-negative-review-slack-ai-reply.json) | [Guide](https://zumpo.io/templates/google-business-negative-review-slack-ai-reply) |
| [Draft replies to new Google Business reviews on webhook trigger](./workflows/inbox-and-reviews/new-review-to-ai-reply-draft.json) | Zumpo Trigger (review.new) | Google Business | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/inbox-and-reviews/new-review-to-ai-reply-draft.json) | [Guide](https://zumpo.io/templates/zapier-new-review-to-ai-reply-draft) |

### AI Agents (6)

Autonomous AI watchdogs, fraud monitors, inbox triage agents, and scheduled content planners.

| Workflow | Trigger | Platforms | Raw Download | Interactive Guide |
| --- | --- | --- | --- | --- |
| [Run a daily Claude ROAS watchdog across Meta, Google & TikTok Ads](./workflows/ai-agents/claude-daily-meta-google-ads-roas-watchdog.json) | Schedule (Daily 08:00) | Facebook, Google Ads, TikTok Ads, Slack | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/ai-agents/claude-daily-meta-google-ads-roas-watchdog.json) | [Guide](https://zumpo.io/templates/claude-daily-meta-google-ads-roas-watchdog) |
| [Alert Slack on creator view-bot bursts and cap-seeking fraud](./workflows/ai-agents/creator-campaign-view-bot-fraud-alert.json) | Schedule (Hourly) | TikTok, Instagram, YouTube, Slack | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/ai-agents/creator-campaign-view-bot-fraud-alert.json) | [Guide](https://zumpo.io/templates/creator-campaign-view-bot-fraud-alert) |
| [Draft and queue a week of cross-platform posts from Claude with human approval](./workflows/ai-agents/claude-weekly-content-planner.json) | Schedule (Weekly Monday) | LinkedIn, X (Twitter), Instagram, Bluesky | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/ai-agents/claude-weekly-content-planner.json) | [Guide](https://zumpo.io/templates/mcp-claude-weekly-content-planner) |
| [Turn git release notes into LinkedIn, X, and Discord launch posts](./workflows/ai-agents/cursor-release-notes-to-social.json) | Webhook (GitHub Release Published) | LinkedIn, X (Twitter), Discord | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/ai-agents/cursor-release-notes-to-social.json) | [Guide](https://zumpo.io/templates/mcp-cursor-release-notes-to-social) |
| [Summarize unread social DMs, comments, and reviews with draft replies](./workflows/ai-agents/unified-inbox-triage-agent.json) | Schedule (Daily 09:00) | Instagram, WhatsApp, Google Business, LinkedIn | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/ai-agents/unified-inbox-triage-agent.json) | [Guide](https://zumpo.io/templates/mcp-unified-inbox-triage-agent) |
| [Audit cross-platform ad performance and CAPI event match quality with Claude](./workflows/ai-agents/ad-spend-and-roas-audit-agent.json) | Schedule (Weekly Monday) | Google Ads, TikTok Ads, Facebook, Pinterest Ads | [Raw JSON](https://raw.githubusercontent.com/Zumpo/n8n-workflows/main/workflows/ai-agents/ad-spend-and-roas-audit-agent.json) | [Guide](https://zumpo.io/templates/mcp-ad-spend-and-roas-audit-agent) |

Check account access before adapting an agent workflow. The [ChatGPT and Snapchat guide](https://zumpo.io/for/chatgpt/snapchat) explains why profile connections are blocked while Zumpo waits for Public Profile API access. For [Grok and X](https://zumpo.io/for/grok/twitter) or [Grok and YouTube](https://zumpo.io/for/grok/youtube), sign-in with Zumpo is still unverified. Review the REST fallback before planning a live test.

## Pricing

Your **first 2 connected accounts are free permanently** on [Zumpo](https://zumpo.io/pricing). Live X (Twitter) publishing is billed separately. Every workflow in this repository works on the free tier so you can import, connect up to 2 accounts, and run real automations right away.

## Validate Locally

This repository ships a zero-dependency validator that checks JSON syntax, n8n node/connection integrity, Sticky Note documentation, ASCII-only text, and zero secrets across all workflows:

```bash
node scripts/validate.mjs
```

## Contributing

Community workflow contributions are welcome! See [CONTRIBUTING.md](./CONTRIBUTING.md) for folder conventions, placeholder standards, and the pull request checklist.

## License

[MIT](./LICENSE) - Copyright (c) 2026 Zumpo
