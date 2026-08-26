"use client";
import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  useEffect,
  useState,
} from "react";



import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  LoaderCircle,
  RefreshCcw,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

import {
  getSessionAudit,
} from "@/lib/api/audit";

import type {
  AuditEvent,
  AuditTrail,
} from "@/lib/types/audit";

import {
  AuditTimeline,
} from "@/components/merchant/audit-timeline";

export default function SessionAuditPage() {
  const router = useRouter();

  const params =
    useParams<{
      sessionId: string;
    }>();

  const sessionId =
    params.sessionId;

  const [
    data,
    setData,
  ] =
    useState<AuditTrail | null>(
      null
    );

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] =
    useState<string | null>(
      null
    );

  useEffect(() => {
    async function load() {
      setLoading(true);

      try {
        const result =
          await getSessionAudit(
            sessionId
          );

        setData(result);
      } catch (
        requestError
      ) {
        setError(
          requestError instanceof Error
            ? requestError.message
            : "Unable to load audit trail."
        );
      } finally {
        setLoading(false);
      }
    }

    void load();
  }, [sessionId]);

  return (
    <main className="audit-page">
      <div className="oc-container audit-container">
        <button
          className="audit-back"
          onClick={() =>
            router.push(
              "/merchant"
            )
          }
        >
          <ArrowLeft
            size={16}
          />
          Back to dashboard
        </button>

        <div className="audit-heading">
          <div className="oc-chip">
            <Sparkles
              size={14}
              color="var(--brand)"
            />
            Explainable commerce
          </div>

          <h1>
            Session Audit Trail
          </h1>

          <p>
            Every meaningful commerce
            action for this shopping
            session, in chronological
            order.
          </p>
        </div>

        <div className="oc-card audit-session-id">
          <span>
            SESSION ID
          </span>

          <code>
            {sessionId}
          </code>
        </div>

        {loading && (
          <div className="audit-loading">
            <LoaderCircle
              className="audit-spin"
            />

            Loading audit trail...
          </div>
        )}

        {error && (
          <div className="audit-error">
            {error}
          </div>
        )}

        {data &&
          !loading && (
            <>
              <div className="audit-count">
                {data.total} recorded
                events
              </div>

              <AuditTimeline
  events={data.events}
/>
            </>
          )}
      </div>

      <AuditStyles />
    </main>
  );
}

function AuditItem({
  event,
  last,
}: {
  event: AuditEvent;
  last: boolean;
}) {
  return (
    <article className="audit-item">
      <div className="audit-marker-wrap">
        <div className="audit-marker">
          {eventIcon(
            event.event_type
          )}
        </div>

        {!last && (
          <div className="audit-line" />
        )}
      </div>

      <div className="oc-card audit-event-card">
        <div className="audit-event-top">
          <div>
            <span>
              {event.event_type.replaceAll(
                "_",
                " "
              )}
            </span>

            <h3>
              {event.message ??
                event.event_type}
            </h3>
          </div>

          <time>
            {new Intl.DateTimeFormat(
              "en-IN",
              {
                dateStyle:
                  "medium",
                timeStyle:
                  "short",
              }
            ).format(
              new Date(
                event.created_at
              )
            )}
          </time>
        </div>

        <div className="audit-actor">
          Actor:{" "}
          <strong>
            {event.actor_type}
          </strong>
        </div>

        {Object.keys(
          event.metadata_json ??
            {}
        ).length > 0 && (
          <details className="audit-metadata">
            <summary>
              View event metadata
            </summary>

            <pre>
              {JSON.stringify(
                event.metadata_json,
                null,
                2
              )}
            </pre>
          </details>
        )}
      </div>
    </article>
  );
}

function eventIcon(
  type: string
) {
  if (
    type.includes(
      "PAYMENT"
    ) ||
    type.includes(
      "RAZORPAY"
    )
  ) {
    return (
      <CreditCard
        size={16}
      />
    );
  }

  if (
    type.includes(
      "APPROVAL"
    )
  ) {
    return (
      <CheckCircle2
        size={16}
      />
    );
  }

  if (
    type.includes(
      "RECOVERY"
    ) ||
    type.includes(
      "BLOCKED"
    )
  ) {
    return (
      <ShieldAlert
        size={16}
      />
    );
  }

  if (
    type.includes(
      "CART"
    ) ||
    type.includes(
      "PRODUCT"
    )
  ) {
    return (
      <ShoppingBag
        size={16}
      />
    );
  }

  return (
    <RefreshCcw
      size={16}
    />
  );
}

function AuditStyles() {
  return (
    <style jsx global>{`
      .audit-page {
        min-height: 760px;
        padding: 38px 0 100px;
      }

      .audit-container {
        max-width: 900px;
      }

      .audit-back {
        border: 0;
        background: transparent;
        padding: 0;
        color: var(--muted);
        cursor: pointer;
        display: inline-flex;
        gap: 7px;
        align-items: center;
      }

      .audit-heading {
        margin-top: 28px;
        max-width: 700px;
      }

      .audit-heading h1 {
        font-size: clamp(
          42px,
          5vw,
          58px
        );
        letter-spacing: -0.035em;
        margin: 14px 0 10px;
      }

      .audit-heading p {
        color: var(--muted);
        line-height: 1.7;
      }

      .audit-session-id {
        margin-top: 25px;
        padding: 16px 20px;
        display: flex;
        justify-content:
          space-between;
        gap: 18px;
        align-items: center;
      }

      .audit-session-id span {
        color: var(--muted);
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.1em;
      }

      .audit-session-id code {
        overflow: hidden;
        text-overflow:
          ellipsis;
      }

      .audit-count {
        margin: 28px 0 14px;
        color: var(--muted);
        font-size: 13px;
      }

      .audit-timeline {
        display: grid;
      }

      .audit-item {
        display: grid;
        grid-template-columns:
          42px
          minmax(0, 1fr);
        gap: 13px;
      }

      .audit-marker-wrap {
        display: grid;
        justify-items: center;
        grid-template-rows:
          38px
          1fr;
      }

      .audit-marker {
        width: 38px;
        height: 38px;
        border-radius: 999px;
        display: grid;
        place-items: center;
        background:
          var(--brand);
        color: white;
      }

      .audit-line {
        width: 1px;
        height: 100%;
        background:
          var(--border);
      }

      .audit-event-card {
        padding: 18px;
        margin-bottom: 15px;
      }

      .audit-event-top {
        display: flex;
        justify-content:
          space-between;
        gap: 20px;
      }

      .audit-event-top span {
        color: var(--brand);
        font-size: 10px;
        letter-spacing: 0.09em;
        font-weight: 800;
      }

      .audit-event-top h3 {
        margin: 4px 0 0;
        font-size: 20px;
      }

      .audit-event-top time {
        color: var(--muted);
        font-size: 11px;
        flex-shrink: 0;
      }

      .audit-actor {
        color: var(--muted);
        font-size: 12px;
        margin-top: 9px;
      }

      .audit-metadata {
        margin-top: 14px;
        border-top:
          1px solid
          var(--border);
        padding-top: 12px;
      }

      .audit-metadata summary {
        cursor: pointer;
        color: var(--brand);
        font-size: 12px;
        font-weight: 700;
      }

      .audit-metadata pre {
        white-space:
          pre-wrap;
        word-break:
          break-word;
        background: #f7f1ed;
        border-radius: 10px;
        padding: 13px;
        overflow: auto;
        font-size: 11px;
      }

      .audit-loading,
      .audit-error {
        padding: 35px;
        margin-top: 25px;
        text-align: center;
      }

      .audit-spin {
        animation:
          audit-spin
          0.9s linear infinite;
      }

      @keyframes audit-spin {
        to {
          transform:
            rotate(360deg);
        }
      }

      @media (
        max-width: 600px
      ) {
        .audit-item {
          grid-template-columns:
            32px
            minmax(0, 1fr);
          gap: 9px;
        }

        .audit-marker {
          width: 32px;
          height: 32px;
        }

        .audit-event-top {
          flex-direction:
            column;
          gap: 7px;
        }

        .audit-session-id {
          align-items:
            flex-start;
          flex-direction:
            column;
        }

        .audit-heading h1 {
          font-size: 40px;
        }
      }
    `}</style>
  );
}