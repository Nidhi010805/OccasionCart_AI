# OccasionCart AI — Growth & Agentic Commerce

OccasionCart is an agentic-commerce demo built for the
**AI Growth & Agentic Commerce** theme.

It has two connected surfaces:

1. A conversational shopper agent that turns occasion +
   budget + preferences into a real merchant cart,
   supports refinements and cross-sells, requires explicit
   approval, then checks out through Razorpay Test Mode.

2. An AI Buyer Gateway that makes the merchant
   machine-transactable through a structured catalog,
   bounded quotes, explicit delegated authorization and
   a Razorpay Test Mode order handoff.


## Why it meets the bar

Every money action is explainable, bounded and gated:

- Prices are integer paise from real catalog rows;
  the agent does not invent products or prices.

- Cart mutations are checked for product activity,
  stock, quantity and session budget.

- Human checkout requires approval of the exact
  cart version and amount.

- AI-buyer checkout requires `buyer_authorized=true`,
  an exact deterministic `quote_id`, and a
  server-enforced `max_amount_paise` ceiling.

- Execution re-computes price and stock immediately
  before creating an order; a changed quote returns
  `409 QUOTE_CHANGED` instead of spending.

- Razorpay Test Mode order creation happens only
  after checkout validation.

- Payment completion requires server-side Razorpay
  signature verification.

- Session, agent, cart, approval, checkout, recovery,
  cross-sell and payment events are available in the
  merchant audit trail.


## AI Buyer Gateway

Open the merchant portal and select:

**AI Buyer Gateway**

The live manifest describes the machine interface
and its safety contract.


### Discover capabilities

GET:

`/api/v1/commerce/manifest`


### Read agent-ready catalog

GET:

`/api/v1/commerce/catalog`

Only active, in-stock products are returned in a
predictable structured shape.


### Create a bounded quote

POST:

`/api/v1/commerce/quote`

Example:

```json
{
  "items": [
    {
      "sku": "JEW-KUNDAN-001",
      "quantity": 1
    },
    {
      "sku": "CLUTCH-PEARL-001",
      "quantity": 1
    }
  ],
  "max_amount_paise": 600000
}