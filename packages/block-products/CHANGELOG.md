## 7.0.2 (2026-12-10)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.3.7
- Updated @23blocks/contracts to 2.6.1

## 7.0.1 (2026-12-10)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.3.6
- Updated @23blocks/contracts to 2.6.0

# 7.0.0 (2026-07-22)

### 🚀 Features

- ⚠️  **@23blocks/block-products:** submissions carry type-specific fields in generic payload ([4511bec](https://github.com/23blocks-OS/frontend-sdk/commit/4511bec))

### ⚠️  Breaking Changes

- **@23blocks/block-products:** submissions carry type-specific fields in generic payload  ([4511bec](https://github.com/23blocks-OS/frontend-sdk/commit/4511bec))
  ProductSubmission, CreateProductSubmissionRequest and
  UpdateProductSubmissionRequest no longer expose vintage/varietal/region/
  alcoholContent. Move those into `payload`. Requires the payload-shape API
  (live in prod as of the 2026-07-22 cutover).
  Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>

### ❤️ Thank You

- Claude Opus 4.8 (1M context)
- Juan Pelaez

## 6.1.2 (2026-06-05)

### 🩹 Fixes

- **@23blocks/block-products:** revert productSubmissionMapper to snake_case wire keys ([a821386](https://github.com/23blocks-OS/frontend-sdk/commit/a821386))

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Juan Pelaez

## 6.1.1 (2026-06-05)

### 🩹 Fixes

- **@23blocks/block-products:** productSubmissionMapper reads camelCase wire keys + missing fields ([5ec18a5](https://github.com/23blocks-OS/frontend-sdk/commit/5ec18a5))

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Juan Pelaez

## 6.1.0 (2026-06-05)

### 🚀 Features

- **@23blocks/block-products:** add userSubmissions + adminSubmissions sub-services ([e288d50](https://github.com/23blocks-OS/frontend-sdk/commit/e288d50))

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Juan Pelaez

## 6.0.1 (2026-06-02)

### 🩹 Fixes

- **@23blocks/block-products:** products.search() no longer collides body+query string ([#8](https://github.com/23blocks-OS/frontend-sdk/issues/8))

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Juan Pelaez

# 6.0.0 (2026-05-28)

### 🩹 Fixes

- ⚠️  **@23blocks/block-products:** rewrite ShoppingListsService for /users/:uid/shoppinglists routes ([#7](https://github.com/23blocks-OS/frontend-sdk/issues/7))

### ⚠️  Breaking Changes

- **@23blocks/block-products:** rewrite ShoppingListsService for /users/:uid/shoppinglists routes  ([#7](https://github.com/23blocks-OS/frontend-sdk/issues/7))
  signature changes on all 8 methods + removal of
  updateItemQuantity + removal of ListShoppingListsParams.userUniqueId.
  Co-Authored-By: Claude Opus 4.7 (1M context) <noreply@anthropic.com>

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.3.5
- Updated @23blocks/contracts to 2.5.0

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Juan Pelaez

## 5.0.3 (2026-05-27)

### 🩹 Fixes

- **@23blocks/block-products:** visitors.create parses JSON:API + uses GuestSerializer fields ([a5c24f1](https://github.com/23blocks-OS/frontend-sdk/commit/a5c24f1))

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Juan Pelaez

## 5.0.2 (2026-05-27)

### 🩹 Fixes

- **@23blocks/block-products:** pin internal deps to caret ranges (no more wildcards) ([#3](https://github.com/23blocks-OS/frontend-sdk/issues/3))

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.3.4

### ❤️ Thank You

- Claude Opus 4.7 (1M context)
- Juan Pelaez

## 5.0.1 (2026-05-27)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.3.3
- Updated @23blocks/contracts to 2.4.0

# 5.0.0 (2026-03-05)

### 🚀 Features

- ⚠️  **@23blocks/block-products:** align all types and services with backend strong params ([81e33ae](https://github.com/23blocks-OS/frontend-sdk/commit/81e33ae))

### ⚠️  Breaking Changes

- **@23blocks/block-products:** align all types and services with backend strong params  ([81e33ae](https://github.com/23blocks-OS/frontend-sdk/commit/81e33ae))
  Request types and service bodies overhauled to match backend strong params.
  Removed fields that don't exist in backend, added missing fields, fixed root keys,
  renamed mismatched fields. Added new services: tags, catalogs, category-images.
  Key changes: product request fields expanded, cart uses sku instead of product IDs,
  product-sets root key fixed (product_set→set), mycarts root keys fixed,
  reviews use comment instead of title/content, stock uses available instead of quantity.
  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

### ❤️ Thank You

- Claude Opus 4.6
- Juan Pelaez

## 4.0.1 (2026-03-03)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.3.2
- Updated @23blocks/contracts to 2.3.2

# 4.0.0 (2026-02-20)

### 🩹 Fixes

- ⚠️  replace appId with apiKey across all block configs to align with BlockConfig contract ([f81626d](https://github.com/23blocks-OS/frontend-sdk/commit/f81626d))
- resolve typecheck errors across all block packages ([6089324](https://github.com/23blocks-OS/frontend-sdk/commit/6089324))

### ⚠️  Breaking Changes

- replace appId with apiKey across all block configs to align with BlockConfig contract  ([f81626d](https://github.com/23blocks-OS/frontend-sdk/commit/f81626d))
  Block config no longer accepts appId. Use apiKey instead.
  Co-Authored-By: Claude Opus 4.6 <noreply@anthropic.com>

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.3.1
- Updated @23blocks/contracts to 2.3.1

### ❤️ Thank You

- Claude Opus 4.6
- Juan Pelaez

## 3.6.0 (2026-02-17)

### 🚀 Features

- add health() method to all 18 blocks for service connectivity checks ([73514a3](https://github.com/23blocks-OS/frontend-sdk/commit/73514a3))

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.3.0
- Updated @23blocks/contracts to 2.3.0

### ❤️ Thank You

- Claude Opus 4.6
- Juan Pelaez

## 3.5.0 (2026-02-08)

### 🚀 Features

- add comprehensive JSDoc documentation and llms.txt for AI agent consumption ([fd97df2](https://github.com/23blocks-OS/frontend-sdk/commit/fd97df2))

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.2.0
- Updated @23blocks/contracts to 2.2.0

### ❤️ Thank You

- Claude Opus 4.6
- Juan Pelaez

## 3.4.4 (2026-02-07)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.1.3
- Updated @23blocks/contracts to 2.1.3

## 3.4.3 (2026-02-06)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.1.2
- Updated @23blocks/contracts to 2.1.2

## 3.4.2 (2026-01-20)

### 🩹 Fixes

- resolve TypeScript errors and add PostTemplate validation support ([250d284](https://github.com/23blocks-OS/frontend-sdk/commit/250d284))

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.1.1
- Updated @23blocks/contracts to 2.1.1

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 3.4.1 (2026-01-16)

### 🩹 Fixes

- **mappers:** remove dangerous uniqueId fallback to resource.id ([e96c555](https://github.com/23blocks-OS/frontend-sdk/commit/e96c555))

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 3.4.0 (2026-01-04)

### 🚀 Features

- implement LOW priority services across SDK blocks ([9296d12](https://github.com/23blocks-OS/frontend-sdk/commit/9296d12))

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 3.3.0 (2026-01-04)

### 🚀 Features

- add remaining MEDIUM priority services across SDK blocks ([4fdfc56](https://github.com/23blocks-OS/frontend-sdk/commit/4fdfc56))

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 3.2.0 (2026-01-04)

### 🚀 Features

- implement HIGH priority missing services ([ab6141f](https://github.com/23blocks-OS/frontend-sdk/commit/ab6141f))

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 3.1.1 (2026-01-04)

### 🩹 Fixes

- export all types, services, and mappers from blocks ([82cc41a](https://github.com/23blocks-OS/frontend-sdk/commit/82cc41a))

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 3.1.0 (2026-01-01)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.1.0
- Updated @23blocks/contracts to 2.1.0

## 3.0.2 (2026-01-01)

### 🩹 Fixes

- add missing fields to update request types ([2d54e25](https://github.com/23blocks-OS/frontend-sdk/commit/2d54e25))

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 3.0.1 (2025-12-17)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.0.1
- Updated @23blocks/contracts to 2.0.1

# 3.0.0 (2025-12-17)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 3.0.0
- Updated @23blocks/contracts to 2.0.0

## 2.2.0 (2025-12-15)

### 🚀 Features

- achieve full Angular/React parity across all SDK blocks ([7debcce](https://github.com/23blocks-OS/frontend-sdk/commit/7debcce))

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 2.1.0 (2025-12-15)

### 🚀 Features

- expand Products, Rewards, Search, University blocks with missing services ([47b250e](https://github.com/23blocks-OS/frontend-sdk/commit/47b250e))

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

# 2.0.0 (2025-12-15)

### 🩹 Fixes

- ⚠️  wrap all API request parameters with correct Rails object keys ([192ad70](https://github.com/23blocks-OS/frontend-sdk/commit/192ad70))

### ⚠️  Breaking Changes

- wrap all API request parameters with correct Rails object keys  ([192ad70](https://github.com/23blocks-OS/frontend-sdk/commit/192ad70))
  All service methods now correctly wrap request bodies
  with Rails-expected parameter keys (e.g., `user:`, `contact:`, `order:`).
  This fixes the critical issue where API requests were failing validation
  because parameters were sent flat instead of wrapped.
  Affected blocks:
  - block-authentication: auth, users, guests, apps, subscriptions, api-keys, roles
  - block-crm: contacts, accounts, leads, opportunities, meetings, quotes
  - block-company: companies, departments, teams, team-members, quarters
  - block-content: posts, comments, categories, tags
  - block-products: products, cart, catalog
  - block-sales: orders, order-details, payments, subscriptions
  - block-conversations: messages, groups, draft-messages, notifications
  - block-wallet: wallets, authorization-codes
  - block-files: storage-files, entity-files, file-schemas
  - block-forms: forms, form-schemas, form-sets, form-instances
  - block-assets: assets, asset-events, asset-audits
  - block-campaigns: campaigns, campaign-media, audiences, landing-pages
  - block-geolocation: locations, addresses, areas, regions, routes, bookings, premises
  - block-rewards: rewards, coupons, loyalty, badges
  - block-onboarding: onboardings, flows, user-journeys, user-identities
  - block-university: courses, lessons, enrollments, assignments, submissions
  - block-jarvis: agents, prompts, workflows, conversations
  Consumer API remains unchanged - this is an internal fix.
  🤖 Generated with [Claude Code](https://claude.com/claude-code)
  Co-Authored-By: Claude Opus 4.5 <noreply@anthropic.com>

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 2.0.0

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez

## 1.0.4 (2025-12-14)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 1.0.4
- Updated @23blocks/contracts to 1.0.4

## 1.0.3 (2025-12-14)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 1.0.3
- Updated @23blocks/contracts to 1.0.3

## 1.0.2 (2025-12-14)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 1.0.2
- Updated @23blocks/contracts to 1.0.2

## 1.0.1 (2025-12-14)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 1.0.1
- Updated @23blocks/contracts to 1.0.1

# 1.0.0 (2025-12-13)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 1.0.0
- Updated @23blocks/contracts to 1.0.0

## 0.2.1 (2025-12-13)

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 0.1.2
- Updated @23blocks/contracts to 0.1.2

## 0.2.0 (2025-12-13)

### 🚀 Features

- add all block packages with React and Angular bindings ([bbeecf7](https://github.com/23blocks-OS/frontend-sdk/commit/bbeecf7))

### 🧱 Updated Dependencies

- Updated @23blocks/jsonapi-codec to 0.1.1
- Updated @23blocks/contracts to 0.1.1

### ❤️ Thank You

- Claude Opus 4.5
- Juan Pelaez