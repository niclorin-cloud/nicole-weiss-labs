# Surface map

A surface is any place where a change to the product can require a second change. A fixed list ("docs and marketing site") is too narrow for some products and noise for others, so each project builds its own map once and checks every PRD against it.

## Build the map (once per project)

1. Gather evidence: the codebase or project-context doc, the live product and website, the help center, the vendor and integration list, and past tickets.
2. Walk the prompts below. Keep what exists, delete what does not, add what is specific to this product.
3. For each surface record its name, where it lives, its owner, and what kind of change touches it.
4. Confirm the list with the user. Ask: "Where have you had to go back and fix something after a launch?"

| Prompt | Examples to look for |
|---|---|
| Who uses it, and where | Customer screens, admin or back office, support tools, each platform (web, iOS, Android, desktop, extension) |
| What machines consume | Public API, webhooks, SDKs, plugins, partner integrations |
| What gets sent | Email, SMS, push, in-app notices, receipts, system messages from vendors |
| Where data goes | Database, exports and imports, reports, analytics events, CRM, data warehouse, logs |
| What the public reads | Marketing pages, pricing, docs, help center, FAQ, changelog, app store listing |
| What is promised | Terms, privacy policy, data processing terms, in-product consent text, sales materials |
| Money | Checkout, plans, invoices, tax, refunds, revenue reporting |
| Running it | Monitoring, alerts, runbooks, support macros, automated tests, feature flags |
| Outside listings | Marketplaces, partner directories, vendor dashboards and their settings |

## Check a PRD against it

For each row of the map mark one of:
- **Changes**: say what changes and who owns it. It needs a feature line or checklist line.
- **Unchanged because**: one short reason.
- **Unknown**: an open question with an owner.

Then work from the other direction. For each new or changed field, status, price, name or rule, search for everything that reads or displays it. For each rule, note where it is enforced (on the server, not only on screen). That finds surfaces the map lacks. Add them to the map.

In light depth, the table may list only the Changes and Unknown rows, followed by one line naming the rows checked and unchanged.
