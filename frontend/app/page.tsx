import Link from "next/link";

import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  WalletCards,
} from "lucide-react";

export default function HomePage() {
  return (
    <main>
      <section
        style={{
          minHeight: "670px",
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          className="oc-container"
          style={{
            display: "grid",
            gridTemplateColumns:
              "minmax(0, 1.08fr) minmax(360px, 0.92fr)",
            gap: 70,
            alignItems: "center",
          }}
        >
          <div>
            <div
              className="oc-chip"
              style={{
                marginBottom: 22,
              }}
            >
              <Sparkles
                size={14}
                color="var(--brand)"
              />
              Agentic shopping for real occasions
            </div>

            <h1
              style={{
                margin: 0,
                fontSize:
                  "clamp(48px, 6vw, 78px)",
                lineHeight: 0.98,
                letterSpacing: "-0.04em",
                maxWidth: 680,
              }}
            >
              Don&apos;t search for products.
              <br />
              Tell us where you&apos;re
              going.
            </h1>

            <p
              style={{
                marginTop: 28,
                maxWidth: 590,
                color: "var(--muted)",
                lineHeight: 1.75,
                fontSize: 17,
              }}
            >
              Describe your occasion,
              outfit, budget and priorities.
              OccasionCart AI builds a
              complete shoppable look using
              real catalog products, keeps it
              within your budget, and only
              proceeds after you approve it.
            </p>

            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 30,
                flexWrap: "wrap",
              }}
            >
              <Link
                href="/shop"
                className="oc-button-primary"
                style={{
                  textDecoration: "none",
                }}
              >
                Build My Look
                <Sparkles size={16} />
              </Link>

              <a
                href="#how-it-works"
                className="oc-button-secondary"
                style={{
                  textDecoration: "none",
                }}
              >
                See How It Works
              </a>
            </div>

            <div
              style={{
                marginTop: 34,
              }}
            >
              <div
                style={{
                  color: "var(--muted)",
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  marginBottom: 12,
                }}
              >
                Try an occasion
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                }}
              >
                {[
                  "Brother's wedding",
                  "College farewell",
                  "Diwali party",
                  "Date night",
                ].map((item) => (
                  <span
                    key={item}
                    className="oc-chip"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <HeroCartPreview />
        </div>
      </section>

      <section
        id="how-it-works"
        style={{
          padding: "90px 0",
          borderTop:
            "1px solid var(--border)",
          borderBottom:
            "1px solid var(--border)",
          background: "#fffaf7",
        }}
      >
        <div className="oc-container">
          <div
            style={{
              textAlign: "center",
              maxWidth: 620,
              margin: "0 auto 55px",
            }}
          >
            <div
              style={{
                fontSize: 12,
                letterSpacing: "0.14em",
                color: "var(--brand)",
                fontWeight: 700,
                marginBottom: 12,
              }}
            >
              HOW IT WORKS
            </div>

            <h2
              style={{
                fontSize: 44,
                margin: 0,
              }}
            >
              Your AI shopping journey
            </h2>

            <p
              style={{
                color: "var(--muted)",
                lineHeight: 1.7,
              }}
            >
              AI can suggest and refine. Your
              backend policies validate. You
              decide when the cart is ready.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(4, minmax(0, 1fr))",
              gap: 18,
            }}
          >
            <JourneyCard
              number="01"
              title="Tell AI"
              text="Describe the occasion naturally — budget, outfit, style and priorities."
            />

            <JourneyCard
              number="02"
              title="AI Curates"
              text="Your intent becomes a complete look made only from active catalog products."
            />

            <JourneyCard
              number="03"
              title="Review & Refine"
              text="Ask for more premium jewellery, cheaper footwear or another alternative."
            />

            <JourneyCard
              number="04"
              title="Approve & Pay"
              text="Approve the exact cart and amount before secure Razorpay checkout."
            />
          </div>
        </div>
      </section>

      <section
        style={{
          padding: "80px 0 10px",
        }}
      >
        <div className="oc-container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(4, 1fr)",
              gap: 14,
            }}
          >
            <Feature
              icon={<Sparkles />}
              title="AI-Powered Stylist"
              text="Understands natural-language shopping intent."
            />

            <Feature
              icon={<WalletCards />}
              title="Budget Bound"
              text="Every cart mutation stays behind backend policy."
            />

            <Feature
              icon={<ShieldCheck />}
              title="Explicit Approval"
              text="AI cannot approve or charge on your behalf."
            />

            <Feature
              icon={<CheckCircle2 />}
              title="Real-Time Validation"
              text="Stock, price and approval are checked again before payment."
            />
          </div>

          <div
            style={{
              marginTop: 45,
              borderRadius: 26,
              padding: "52px",
              color: "white",
              background:
                "linear-gradient(120deg, #4a0a1b, #741a31)",
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              gap: 30,
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 42,
                }}
              >
                Ready for your perfect look?
              </h2>

              <p
                style={{
                  opacity: 0.78,
                  maxWidth: 530,
                  lineHeight: 1.7,
                }}
              >
                Stop opening twenty product
                tabs. Tell OccasionCart what
                you&apos;re getting ready for.
              </p>
            </div>

            <Link
              href="/shop"
              className="oc-button-secondary"
              style={{
                textDecoration: "none",
                flexShrink: 0,
              }}
            >
              Start Shopping
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function HeroCartPreview() {
  return (
    <div
      className="oc-card"
      style={{
        padding: 25,
        maxWidth: 430,
        width: "100%",
        justifySelf: "end",
      }}
    >
      <div
        style={{
          borderRadius: 14,
          background: "#f8f1ef",
          padding: 14,
          marginBottom: 24,
          color: "#50383b",
          fontSize: 14,
          lineHeight: 1.6,
        }}
      >
        <strong
          style={{
            color: "var(--brand)",
          }}
        >
          ✦
        </strong>{" "}
        “Bhai ki shaadi hai. Lavender
        lehenga already hai. Budget ₹10,000.”
      </div>

      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "end",
          paddingBottom: 10,
          borderBottom:
            "2px solid var(--brand)",
        }}
      >
        <div>
          <div
            className="brand-serif"
            style={{
              fontSize: 25,
            }}
          >
            Curated Cart
          </div>

          <span
            style={{
              color: "var(--muted)",
              fontSize: 12,
            }}
          >
            AI built, policy bounded
          </span>
        </div>

        <div
          style={{
            textAlign: "right",
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "var(--muted)",
            }}
          >
            TOTAL / BUDGET
          </div>

          <strong>
            ₹9,196 / ₹10,000
          </strong>
        </div>
      </div>

      <PreviewItem
        icon="💎"
        name="Kundan Choker Set"
        meta="Premium priority"
        price="₹4,299"
      />

      <PreviewItem
        icon="👠"
        name="Embellished Heels"
        meta="Budget-conscious"
        price="₹1,699"
      />

      <PreviewItem
        icon="👜"
        name="Pearl Trim Potli"
        meta="Complete-look match"
        price="₹1,399"
      />

      <div
        style={{
          marginTop: 18,
          borderTop:
            "1px solid var(--border)",
          paddingTop: 17,
          display: "flex",
          justifyContent:
            "space-between",
          color: "var(--success)",
          fontSize: 13,
        }}
      >
        <span>
          ✓ Within budget
        </span>

        <span>
          ₹804 remaining
        </span>
      </div>
    </div>
  );
}

function PreviewItem({
  icon,
  name,
  meta,
  price,
}: {
  icon: string;
  name: string;
  meta: string;
  price: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "46px 1fr auto",
        gap: 12,
        alignItems: "center",
        padding: "18px 0",
        borderBottom:
          "1px solid var(--border)",
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: 10,
          background: "#f1e9e3",
          display: "grid",
          placeItems: "center",
          fontSize: 20,
        }}
      >
        {icon}
      </div>

      <div>
        <div
          style={{
            fontWeight: 700,
            fontSize: 14,
          }}
        >
          {name}
        </div>

        <div
          style={{
            marginTop: 3,
            fontSize: 12,
            color: "var(--muted)",
          }}
        >
          {meta}
        </div>
      </div>

      <strong>
        {price}
      </strong>
    </div>
  );
}

function JourneyCard({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div
      className="oc-card"
      style={{
        padding: 25,
      }}
    >
      <div
        style={{
          color: "var(--gold)",
          fontSize: 13,
          fontWeight: 800,
        }}
      >
        {number}
      </div>

      <h3
        style={{
          fontSize: 23,
          marginBottom: 9,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          color: "var(--muted)",
          lineHeight: 1.65,
          margin: 0,
          fontSize: 14,
        }}
      >
        {text}
      </p>
    </div>
  );
}

function Feature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div
      style={{
        border:
          "1px solid var(--border)",
        borderRadius: 14,
        padding: 20,
        display: "flex",
        gap: 13,
      }}
    >
      <div
        style={{
          color: "var(--gold)",
        }}
      >
        {icon}
      </div>

      <div>
        <div
          style={{
            fontWeight: 750,
            marginBottom: 4,
          }}
        >
          {title}
        </div>

        <div
          style={{
            color: "var(--muted)",
            fontSize: 13,
            lineHeight: 1.5,
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
}