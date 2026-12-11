# MDO Order Workflow — Visual Flowchart

End-to-end **Manufacturer → Dealer → Rep Group → Asset lifecycle → General Contractor → Installer → Service** workflow for MDO business and development documentation.

## How to view

| Method | Location |
|--------|----------|
| **Rendered diagram (recommended)** | Open [`mdo-order-workflow.html`](./mdo-order-workflow.html) in a browser |
| **Mermaid source** | [`diagrams/mdo-order-workflow.mmd`](./diagrams/mdo-order-workflow.mmd) |
| **GitHub / IDE preview** | This file — Mermaid block below |

## Actors (swimlanes)

| Swimlane | Role in flow |
|----------|----------------|
| **Manufacturer** | Asset PO, invoicing, payment checks, production, testing, pre-crating payment, crating, shipping |
| **Dealer** | Multi-location ordering, tracking, **approval gates** for GC and Installer quotations |
| **Rep Group** | App + email alerts on stage changes; email comment/reply; status on every notification |
| **General Contractor** | Quotation + invoice to Dealer; work starts after **Dealer approval** |
| **Installer** | Quotation to Dealer; installation starts after **Dealer approval** |
| **Service Team** | Service ticket after installation, **linked to the same Order / Asset** |

## Key business rules (shown on diagram)

1. **One Dealer, many locations** — order placement is scoped to a selected dealer location; all locations roll up to the same dealer order tracking.
2. **Rep Group** — notified whenever the order enters a relevant stage; notifications include **current stage/status**; replies via **email** sync to the order activity log.
3. **Dealer approvals** — GC quotation/invoice approval authorizes contractor work; installer quotation approval authorizes installation.
4. **Service** — post-installation service tickets remain tied to the originating **Order ID** and **Asset ID**.

## End-to-end swimlane flowchart

```mermaid
flowchart TB
  classDef notify fill:#e8f4fc,stroke:#1565c0,stroke-width:1px
  classDef decision fill:#fff8e1,stroke:#f9a825,stroke-width:2px
  classDef status fill:#f3e5f5,stroke:#6a1b9a,stroke-width:1px
  classDef link fill:#e8f5e9,stroke:#2e7d32,stroke-width:1px

  subgraph MANUFACTURER["Swimlane: Manufacturer"]
    direction TB
    M_START([Workflow start])
    M_CATALOG[Catalog / product & pricing setup]
    M_PO_SCREEN[Screen: Asset PO & Orders]
    M_CREATE_PO[Action: Create / manage Asset PO]
    M_PO_STATUS["Status: PO_CREATED"]
    M_INV_SCREEN[Screen: PO Invoice]
    M_SUBMIT_INV[Action: Submit PO invoice]
    M_PAY_VERIFY_PO[Action: Payment verification — PO invoice]
    M_PAY_PO_OK{PO payment verified?}
    M_PROD_SCREEN[Screen: Asset Production Entry]
    M_PROD_ENTRY[Action: Enter production details]
    M_PROD_STATUS["Status: IN_PRODUCTION"]
    M_TEST_SCREEN[Screen: Asset Testing Entry]
    M_TEST_ENTRY[Action: Enter testing results]
    M_TEST_STATUS["Status: TESTING_COMPLETE"]
    M_PRECRATE_PAY[Action: Payment verification — pre-crating]
    M_PRECRATE_OK{Pre-crating payment verified?}
    M_CRATE_SCREEN[Screen: Crating]
    M_CRATE[Action: Complete crating]
    M_CRATE_STATUS["Status: CRATED"]
    M_SHIP_SCREEN[Screen: Shipping]
    M_SHIP[Action: Dispatch / tracking entry]
    M_SHIP_STATUS["Status: SHIPPED"]
    M_HANDOFF_GC[Handoff: Asset shipped to job site / GC]

    M_START --> M_CATALOG
    M_CATALOG --> M_PO_SCREEN
    M_PO_SCREEN --> M_CREATE_PO --> M_PO_STATUS
    M_PO_STATUS --> M_INV_SCREEN --> M_SUBMIT_INV --> M_PAY_VERIFY_PO --> M_PAY_PO_OK
    M_PAY_PO_OK -->|No — hold / rework| M_INV_SCREEN
    M_PAY_PO_OK -->|Yes| M_PROD_SCREEN --> M_PROD_ENTRY --> M_PROD_STATUS
    M_PROD_STATUS --> M_TEST_SCREEN --> M_TEST_ENTRY --> M_TEST_STATUS
    M_TEST_STATUS --> M_PRECRATE_PAY --> M_PRECRATE_OK
    M_PRECRATE_OK -->|No — hold| M_PRECRATE_PAY
    M_PRECRATE_OK -->|Yes| M_CRATE_SCREEN --> M_CRATE --> M_CRATE_STATUS
    M_CRATE_STATUS --> M_SHIP_SCREEN --> M_SHIP --> M_SHIP_STATUS --> M_HANDOFF_GC
  end

  subgraph DEALER["Swimlane: Dealer"]
    direction TB
    D_LOGIN[Screen: Dealer portal login]
    D_LOC{Select dealer location}
    D_LOC_A[Location A — place order]
    D_LOC_B[Location B — place order]
    D_LOC_N[Location N — place order]
    D_ORDER_SCREEN[Screen: Create / submit MDO order]
    D_SUBMIT[Action: Submit order]
    D_ORDER_STATUS["Status: ORDER_SUBMITTED"]
    D_TRACK[Screen: Order tracking — all locations]
    D_GC_INBOX[Screen: GC quotation & invoice inbox]
    D_GC_REVIEW{Approve GC quotation & invoice?}
    D_GC_REJECT[Action: Request revision / reject]
    D_GC_APPROVED["Status: GC_WORK_AUTHORIZED"]
    D_INST_INBOX[Screen: Installer quotation inbox]
    D_INST_REVIEW{Approve installer quotation?}
    D_INST_REJECT[Action: Request revision / reject]
    D_INST_APPROVED["Status: INSTALLATION_AUTHORIZED"]
    D_INSTALL_DONE[Notification: Installation complete]

    D_LOGIN --> D_LOC
    D_LOC --> D_LOC_A & D_LOC_B & D_LOC_N
    D_LOC_A & D_LOC_B & D_LOC_N --> D_ORDER_SCREEN
    D_ORDER_SCREEN --> D_SUBMIT --> D_ORDER_STATUS
    D_ORDER_STATUS --> D_TRACK
    D_GC_INBOX --> D_GC_REVIEW
    D_GC_REVIEW -->|No| D_GC_REJECT
    D_GC_REJECT -.-> D_GC_INBOX
    D_GC_REVIEW -->|Yes| D_GC_APPROVED
    D_INST_INBOX --> D_INST_REVIEW
    D_INST_REVIEW -->|No| D_INST_REJECT
    D_INST_REJECT -.-> D_INST_INBOX
    D_INST_REVIEW -->|Yes| D_INST_APPROVED
  end

  subgraph REP_GROUP["Swimlane: Rep Group"]
    direction TB
    RG_APP[In-app notification center]
    RG_EMAIL[Email notification]
    RG_STATUS["Shows current order stage / status on each alert"]
    RG_COMMENT[Action: Comment / reply via email thread]
    RG_SYNC[Comments synced to order activity log]

    RG_APP --- RG_STATUS
    RG_EMAIL --- RG_STATUS
    RG_EMAIL --> RG_COMMENT --> RG_SYNC
  end

  subgraph GENERAL_CONTRACTOR["Swimlane: General Contractor"]
    direction TB
    GC_READY[Asset on site / shipping confirmed]
    GC_QUOTE_SCREEN[Screen: Quotation builder]
    GC_SHARE[Action: Share quotation + invoice with Dealer]
    GC_WAIT[Wait for dealer approval]
    GC_REVISE[Action: Revise quotation / invoice]
    GC_WORK[Action: Perform contractor work]
    GC_WORK_STATUS["Status: CONTRACTOR_WORK_COMPLETE"]
    GC_HANDOFF_INST[Handoff: Site ready for installer]

    GC_READY --> GC_QUOTE_SCREEN --> GC_SHARE --> GC_WAIT
    D_GC_REJECT --> GC_REVISE
    GC_REVISE --> GC_SHARE
    D_GC_APPROVED --> GC_WORK --> GC_WORK_STATUS --> GC_HANDOFF_INST
  end

  subgraph INSTALLER["Swimlane: Installer"]
    direction TB
    I_SITE[Site ready from GC]
    I_QUOTE_SCREEN[Screen: Installer quotation]
    I_SHARE[Action: Share quotation with Dealer]
    I_WAIT[Wait for dealer approval]
    I_REVISE[Action: Revise quotation]
    I_INSTALL[Action: Perform installation]
    I_INSTALL_STATUS["Status: INSTALLATION_COMPLETE"]

    I_SITE --> I_QUOTE_SCREEN --> I_SHARE --> I_WAIT
    D_INST_REJECT --> I_REVISE
    I_REVISE --> I_SHARE
    D_INST_APPROVED --> I_INSTALL --> I_INSTALL_STATUS
  end

  subgraph SERVICE_TEAM["Swimlane: Service Team"]
    direction TB
    ST_TRIGGER([Post-installation])
    ST_TICKET_SCREEN[Screen: Service ticket]
    ST_CREATE[Action: Create service ticket]
    ST_LINK["Linked to same Order ID + Asset ID"]
    ST_ONGOING[Action: Triage, dispatch, resolve, close]

    ST_TRIGGER --> ST_TICKET_SCREEN --> ST_CREATE --> ST_LINK --> ST_ONGOING
  end

  M_CATALOG -.-> D_LOGIN
  D_ORDER_STATUS --> M_PO_SCREEN

  D_ORDER_STATUS --> RG_NOTIFY1{{Stage change}}
  M_PO_STATUS --> RG_NOTIFY2{{Stage change}}
  M_PAY_PO_OK -->|Yes| RG_NOTIFY3{{Stage change}}
  M_PROD_STATUS --> RG_NOTIFY4{{Stage change}}
  M_TEST_STATUS --> RG_NOTIFY5{{Stage change}}
  M_PRECRATE_OK -->|Yes| RG_NOTIFY6{{Stage change}}
  M_CRATE_STATUS --> RG_NOTIFY7{{Stage change}}
  M_SHIP_STATUS --> RG_NOTIFY8{{Stage change}}
  D_GC_APPROVED --> RG_NOTIFY9{{Stage change}}
  GC_WORK_STATUS --> RG_NOTIFY10{{Stage change}}
  D_INST_APPROVED --> RG_NOTIFY11{{Stage change}}
  I_INSTALL_STATUS --> RG_NOTIFY12{{Stage change}}

  RG_NOTIFY1 & RG_NOTIFY2 & RG_NOTIFY3 & RG_NOTIFY4 & RG_NOTIFY5 & RG_NOTIFY6 & RG_NOTIFY7 & RG_NOTIFY8 & RG_NOTIFY9 & RG_NOTIFY10 & RG_NOTIFY11 & RG_NOTIFY12 --> RG_APP
  RG_NOTIFY1 & RG_NOTIFY2 & RG_NOTIFY3 & RG_NOTIFY4 & RG_NOTIFY5 & RG_NOTIFY6 & RG_NOTIFY7 & RG_NOTIFY8 & RG_NOTIFY9 & RG_NOTIFY10 & RG_NOTIFY11 & RG_NOTIFY12 --> RG_EMAIL

  D_TRACK -. monitors .-> M_PO_STATUS
  M_HANDOFF_GC --> GC_READY
  D_TRACK -.-> GC_READY
  GC_SHARE --> D_GC_INBOX
  D_GC_APPROVED --> GC_WORK
  GC_HANDOFF_INST --> I_SITE
  I_SHARE --> D_INST_INBOX
  D_INST_APPROVED --> I_INSTALL
  D_INSTALL_DONE --- I_INSTALL_STATUS
  I_INSTALL_STATUS --> ST_TRIGGER

  class RG_NOTIFY1,RG_NOTIFY2,RG_NOTIFY3,RG_NOTIFY4,RG_NOTIFY5,RG_NOTIFY6,RG_NOTIFY7,RG_NOTIFY8,RG_NOTIFY9,RG_NOTIFY10,RG_NOTIFY11,RG_NOTIFY12 notify
  class M_PAY_PO_OK,M_PRECRATE_OK,D_GC_REVIEW,D_INST_REVIEW,D_LOC decision
  class M_PO_STATUS,M_PROD_STATUS,M_TEST_STATUS,M_CRATE_STATUS,M_SHIP_STATUS,D_ORDER_STATUS,D_GC_APPROVED,D_INST_APPROVED,GC_WORK_STATUS,I_INSTALL_STATUS status
  class ST_LINK link
```

## Stage → status reference (linear asset path)

| Step | Typical status shown to Rep Group / Dealer |
|------|---------------------------------------------|
| Dealer submits order | `ORDER_SUBMITTED` |
| Asset PO created | `PO_CREATED` |
| PO invoice payment verified | `PO_PAYMENT_VERIFIED` |
| Production entry | `IN_PRODUCTION` |
| Testing entry | `TESTING_COMPLETE` |
| Pre-crating payment verified | `PRE_CRATE_PAYMENT_VERIFIED` |
| Crating | `CRATED` |
| Shipping | `SHIPPED` |
| Dealer approves GC package | `GC_WORK_AUTHORIZED` |
| Contractor work complete | `CONTRACTOR_WORK_COMPLETE` |
| Dealer approves installer quote | `INSTALLATION_AUTHORIZED` |
| Installation complete | `INSTALLATION_COMPLETE` |
| Service ticket | `SERVICE_OPEN` (linked order/asset) |

## Rep Group notification touchpoints

Rep Group receives **in-app + email** alerts (with **current stage/status**) at minimum on:

- Order submitted (Dealer)
- PO created, PO payment approved, production, testing, pre-crate payment, crated, shipped (Manufacturer path)
- GC work authorized, contractor work complete (GC path)
- Installation authorized, installation complete (Installer path)

Email **comment/reply** on notification threads is recorded on the order activity log.

---

*Documentation only — no application code or business logic was changed.*
