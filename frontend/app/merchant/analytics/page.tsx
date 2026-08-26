"use client";

import { useEffect, useMemo, useState } from "react";

import {
  AlertTriangle,
  BarChart3,
  CreditCard,
  IndianRupee,
  LoaderCircle,
  RefreshCcw,
  ShoppingBag,
  TrendingUp,
  Users,
} from "lucide-react";

import { getMerchantAnalytics } from "@/lib/api/analytics";

import type {
  MerchantAnalytics,
} from "@/lib/types/analytics";

import { formatINR } from "@/lib/utils/currency";

export default function AnalyticsPage() {
  const [data, setData] =
    useState<MerchantAnalytics | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  async function loadAnalytics() {
    setLoading(true);

    try {
      const result =
        await getMerchantAnalytics(10);

      setData(result);
      setError(null);
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : "Unable to load analytics."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadAnalytics();
  }, []);

  const maxCategoryValue = useMemo(() => {
    if (!data?.category_performance?.length) {
      return 1;
    }

    return Math.max(
      ...data.category_performance.map((item: any) =>
        Math.max(
          Number(item.orders ?? 0),
          Number(item.sessions ?? 0),
          Number(item.revenue_paise ?? 0) / 100
        )
      ),
      1
    );
  }, [data]);

  if (loading) {
    return (
      <main className="analytics-state">
        <LoaderCircle
          size={30}
          className="analytics-spin"
        />

        <strong>
          Loading analytics...
        </strong>

        <AnalyticsStyles />
      </main>
    );
  }

  if (!data) {
    return (
      <main className="analytics-state">
        <AlertTriangle size={30} />

        <strong>
          {error ??
            "Unable to load analytics."}
        </strong>

        <button
          className="analytics-primary-button"
          onClick={() => {
            void loadAnalytics();
          }}
        >
          Try Again
        </button>

        <AnalyticsStyles />
      </main>
    );
  }

  const {
    overview,
    recent_orders,
    recent_sessions,
    category_performance,
  } = data;

  const conversion =
    Number(
      overview.checkout_conversion_rate ?? 0
    );

  const paidRate =
    Number(overview.total_orders ?? 0) > 0
      ? Math.round(
          (Number(overview.paid_orders ?? 0) /
            Number(overview.total_orders ?? 1)) *
            100
        )
      : 0;

  return (
    <main className="analytics-page">
      <div className="analytics-container">
        <header className="analytics-header">
          <div>
            <span className="analytics-eyebrow">
              ANALYTICS
            </span>

            <h1>
              Performance Analytics
            </h1>

            <p>
              Track merchant revenue,
              conversion, checkout
              performance and shopping
              activity.
            </p>
          </div>

          <button
            className="analytics-refresh"
            onClick={() => {
              void loadAnalytics();
            }}
          >
            <RefreshCcw size={15} />
            Refresh
          </button>
        </header>

        <section className="analytics-kpis">
          <AnalyticsCard
            label="Total Revenue"
            value={formatINR(
              overview.total_revenue_paise
            )}
            helper="Verified revenue"
            icon={<IndianRupee size={18} />}
          />

          <AnalyticsCard
            label="Shopping Sessions"
            value={String(
              overview.total_sessions
            )}
            helper="Total AI sessions"
            icon={<Users size={18} />}
          />

          <AnalyticsCard
            label="Paid Orders"
            value={String(
              overview.paid_orders
            )}
            helper={`${overview.total_orders} total orders`}
            icon={<CreditCard size={18} />}
          />

          <AnalyticsCard
            label="Conversion Rate"
            value={`${conversion}%`}
            helper="Checkout conversion"
            icon={<TrendingUp size={18} />}
          />
        </section>

        <section className="analytics-main-grid">
          <article className="analytics-panel analytics-conversion-panel">
            <div className="analytics-panel-heading">
              <div>
                <span>
                  CONVERSION
                </span>

                <h2>
                  Checkout Performance
                </h2>
              </div>

              <BarChart3 size={20} />
            </div>

            <div className="analytics-funnel">
              <FunnelRow
                label="Shopping Sessions"
                value={
                  overview.total_sessions
                }
                max={
                  overview.total_sessions
                }
              />

              <FunnelRow
                label="Carts Created"
                value={
                  overview.total_carts
                }
                max={
                  overview.total_sessions
                }
              />

              <FunnelRow
                label="Orders"
                value={
                  overview.total_orders
                }
                max={
                  overview.total_sessions
                }
              />

              <FunnelRow
                label="Paid Orders"
                value={
                  overview.paid_orders
                }
                max={
                  overview.total_sessions
                }
              />
            </div>

            <div className="analytics-conversion-footer">
              <div>
                <small>
                  Checkout conversion
                </small>

                <strong>
                  {conversion}%
                </strong>
              </div>

              <div>
                <small>
                  Order payment success
                </small>

                <strong>
                  {paidRate}%
                </strong>
              </div>
            </div>
          </article>

          <article className="analytics-panel">
            <div className="analytics-panel-heading">
              <div>
                <span>
                  HEALTH
                </span>

                <h2>
                  Checkout Health
                </h2>
              </div>
            </div>

            <div className="analytics-health-list">
              <HealthItem
                label="Checkout Blocks"
                value={
                  overview.checkout_blocked_count
                }
                icon={
                  <AlertTriangle
                    size={17}
                  />
                }
              />

              <HealthItem
                label="Recoveries"
                value={
                  overview.recovery_required_count
                }
                icon={
                  <RefreshCcw
                    size={17}
                  />
                }
              />

              <HealthItem
                label="Payment Failures"
                value={
                  overview.payment_failed_count
                }
                icon={
                  <CreditCard
                    size={17}
                  />
                }
              />

              <HealthItem
                label="Average Order Value"
                value={formatINR(
                  overview.average_order_value_paise
                )}
                icon={
                  <ShoppingBag
                    size={17}
                  />
                }
              />
            </div>
          </article>
        </section>

        <section className="analytics-panel analytics-category-panel">
          <div className="analytics-panel-heading">
            <div>
              <span>
                CATEGORY PERFORMANCE
              </span>

              <h2>
                Category Breakdown
              </h2>
            </div>
          </div>

          {category_performance?.length ? (
            <div className="analytics-category-list">
              {category_performance.map(
                (item: any, index: number) => {
                  const categoryName =
                    item.category ??
                    item.name ??
                    `Category ${index + 1}`;

                  const categoryOrders =
                    Number(
                      item.orders ??
                        item.total_orders ??
                        0
                    );

                  const categorySessions =
                    Number(
                      item.sessions ??
                        item.total_sessions ??
                        0
                    );

                  const categoryRevenue =
                    Number(
                      item.revenue_paise ??
                        item.total_revenue_paise ??
                        0
                    );

                  const barValue =
                    Math.max(
                      categoryOrders,
                      categorySessions,
                      categoryRevenue / 100
                    );

                  const width =
                    Math.max(
                      7,
                      Math.min(
                        100,
                        (barValue /
                          maxCategoryValue) *
                          100
                      )
                    );

                  return (
                    <div
                      className="analytics-category-row"
                      key={`${categoryName}-${index}`}
                    >
                      <div className="analytics-category-meta">
                        <strong>
                          {categoryName}
                        </strong>

                        <small>
                          {categoryOrders} orders
                          {" • "}
                          {categorySessions} sessions
                        </small>
                      </div>

                      <div className="analytics-category-track">
                        <div
                          className="analytics-category-fill"
                          style={{
                            width: `${width}%`,
                          }}
                        />
                      </div>

                      <strong className="analytics-category-value">
                        {formatINR(
                          categoryRevenue
                        )}
                      </strong>
                    </div>
                  );
                }
              )}
            </div>
          ) : (
            <p className="analytics-empty">
              No category analytics
              available yet.
            </p>
          )}
        </section>

        <section className="analytics-bottom-grid">
          <article className="analytics-panel">
            <div className="analytics-panel-heading">
              <div>
                <span>
                  RECENT ACTIVITY
                </span>

                <h2>
                  Shopping Sessions
                </h2>
              </div>
            </div>

            {recent_sessions?.length ? (
              <div className="analytics-table-wrap">
                <table className="analytics-table">
                  <thead>
                    <tr>
                      <th>Session</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recent_sessions
                      .slice(0, 6)
                      .map(
                        (
                          session: any,
                          index: number
                        ) => (
                          <tr
                            key={
                              session.id ??
                              session.session_id ??
                              index
                            }
                          >
                            <td>
                              {session.id ??
                                session.session_id ??
                                `Session ${index + 1}`}
                            </td>

                            <td>
                              <span className="analytics-status">
                                {session.status ??
                                  "Active"}
                              </span>
                            </td>
                          </tr>
                        )
                      )}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="analytics-empty">
                No recent sessions.
              </p>
            )}
          </article>

          <article className="analytics-panel">
            <div className="analytics-panel-heading">
              <div>
                <span>
                  ORDERS
                </span>

                <h2>
                  Recent Orders
                </h2>
              </div>
            </div>

            {recent_orders?.length ? (
              <div className="analytics-table-wrap">
                <table className="analytics-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Status</th>
                      <th>Total</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recent_orders
                      .slice(0, 6)
                      .map(
                        (
                          order: any,
                          index: number
                        ) => (
                          <tr
                            key={
                              order.id ??
                              order.order_id ??
                              index
                            }
                          >
                            <td>
                              {order.id ??
                                order.order_id ??
                                `Order ${index + 1}`}
                            </td>

                            <td>
                              <span className="analytics-status">
                                {order.status ??
                                  order.payment_status ??
                                  "Pending"}
                              </span>
                            </td>

                            <td>
                              {formatINR(
                                Number(
                                  order.total_paise ??
                                    order.amount_paise ??
                                    order.total_amount_paise ??
                                    0
                                )
                              )}
                            </td>
                          </tr>
                        )
                      )}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="analytics-empty">
                No recent orders.
              </p>
            )}
          </article>
        </section>
      </div>

      <AnalyticsStyles />
    </main>
  );
}

function AnalyticsCard({
  label,
  value,
  helper,
  icon,
}: {
  label: string;
  value: string;
  helper: string;
  icon: React.ReactNode;
}) {
  return (
    <article className="analytics-card">
      <div className="analytics-card-icon">
        {icon}
      </div>

      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>

      <small>
        {helper}
      </small>
    </article>
  );
}

function FunnelRow({
  label,
  value,
  max,
}: {
  label: string;
  value: number;
  max: number;
}) {
  const width =
    max > 0
      ? Math.max(
          4,
          Math.min(
            100,
            (Number(value) /
              Number(max)) *
              100
          )
        )
      : 4;

  return (
    <div className="analytics-funnel-row">
      <div className="analytics-funnel-label">
        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>
      </div>

      <div className="analytics-funnel-track">
        <div
          className="analytics-funnel-fill"
          style={{
            width: `${width}%`,
          }}
        />
      </div>
    </div>
  );
}

function HealthItem({
  label,
  value,
  icon,
}: {
  label: string;
  value: React.ReactNode;
  icon: React.ReactNode;
}) {
  return (
    <div className="analytics-health-item">
      <div className="analytics-health-icon">
        {icon}
      </div>

      <div>
        <span>
          {label}
        </span>

        <strong>
          {value}
        </strong>
      </div>
    </div>
  );
}

function AnalyticsStyles() {
  return (
    <style jsx global>{`
      .analytics-page {
        min-height: 100vh;
        padding: 42px 38px 90px;
        background: #fbf8f6;
      }

      .analytics-container {
        width: 100%;
        max-width: 1180px;
      }

      .analytics-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 24px;
        margin-bottom: 28px;
      }

      .analytics-eyebrow,
      .analytics-panel-heading span {
        display: block;
        margin-bottom: 7px;
        color: var(--muted);
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.13em;
      }

      .analytics-header h1 {
        margin: 0;
        color: #541023;
        font-size: clamp(
          34px,
          4vw,
          45px
        );
        letter-spacing: -0.035em;
      }

      .analytics-header p {
        max-width: 590px;
        margin: 10px 0 0;
        color: var(--muted);
        font-size: 13px;
        line-height: 1.65;
      }

      .analytics-refresh,
      .analytics-primary-button {
        min-height: 40px;
        padding: 0 15px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 1px solid var(--border);
        border-radius: 9px;
        background: white;
        color: var(--brand);
        cursor: pointer;
        font-weight: 700;
      }

      .analytics-primary-button {
        background: var(--brand);
        color: white;
      }

      .analytics-kpis {
        display: grid;
        grid-template-columns:
          repeat(
            4,
            minmax(0, 1fr)
          );
        gap: 14px;
      }

      .analytics-card,
      .analytics-panel {
        border: 1px solid var(--border);
        border-radius: 14px;
        background: #fffdfb;
        box-shadow:
          0 8px 22px
          rgba(85, 16, 35, 0.035);
      }

      .analytics-card {
        position: relative;
        padding: 20px;
      }

      .analytics-card-icon {
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        margin-bottom: 22px;
        border-radius: 10px;
        background: var(--brand-soft);
        color: var(--brand);
      }

      .analytics-card > span {
        display: block;
        color: var(--muted);
        font-size: 11px;
        font-weight: 700;
      }

      .analytics-card > strong {
        display: block;
        margin-top: 7px;
        color: #541023;
        font-family:
          Georgia,
          "Times New Roman",
          serif;
        font-size: 29px;
      }

      .analytics-card > small {
        display: block;
        margin-top: 5px;
        color: var(--muted);
        font-size: 10px;
      }

      .analytics-main-grid {
        display: grid;
        grid-template-columns:
          minmax(0, 1.4fr)
          minmax(300px, 0.6fr);
        gap: 18px;
        margin-top: 20px;
      }

      .analytics-panel {
        padding: 22px;
      }

      .analytics-panel-heading {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 22px;
        color: var(--brand);
      }

      .analytics-panel-heading h2 {
        margin: 0;
        color: #541023;
        font-size: 21px;
      }

      .analytics-funnel {
        display: grid;
        gap: 17px;
      }

      .analytics-funnel-label {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 7px;
        color: var(--muted);
        font-size: 11px;
      }

      .analytics-funnel-label strong {
        color: #541023;
      }

      .analytics-funnel-track,
      .analytics-category-track {
        height: 10px;
        overflow: hidden;
        border-radius: 999px;
        background: #f0e7e9;
      }

      .analytics-funnel-fill,
      .analytics-category-fill {
        height: 100%;
        border-radius: inherit;
        background: #6f263c;
      }

      .analytics-conversion-footer {
        display: grid;
        grid-template-columns:
          repeat(
            2,
            minmax(0, 1fr)
          );
        gap: 12px;
        margin-top: 24px;
        padding-top: 18px;
        border-top: 1px solid var(--border);
      }

      .analytics-conversion-footer div {
        padding: 13px;
        border-radius: 10px;
        background: #fbf7f4;
      }

      .analytics-conversion-footer small {
        display: block;
        color: var(--muted);
        font-size: 10px;
      }

      .analytics-conversion-footer strong {
        display: block;
        margin-top: 5px;
        color: #541023;
        font-size: 22px;
      }

      .analytics-health-list {
        display: grid;
        gap: 11px;
      }

      .analytics-health-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px;
        border: 1px solid var(--border);
        border-radius: 10px;
      }

      .analytics-health-icon {
        width: 35px;
        height: 35px;
        display: grid;
        place-items: center;
        flex-shrink: 0;
        border-radius: 9px;
        background: var(--brand-soft);
        color: var(--brand);
      }

      .analytics-health-item span {
        display: block;
        color: var(--muted);
        font-size: 10px;
      }

      .analytics-health-item strong {
        display: block;
        margin-top: 3px;
        color: #541023;
        font-size: 15px;
      }

      .analytics-category-panel {
        margin-top: 18px;
      }

      .analytics-category-list {
        display: grid;
        gap: 15px;
      }

      .analytics-category-row {
        display: grid;
        grid-template-columns:
          minmax(150px, 0.8fr)
          minmax(200px, 1.8fr)
          minmax(90px, auto);
        align-items: center;
        gap: 17px;
      }

      .analytics-category-meta strong {
        display: block;
        color: #541023;
        font-size: 12px;
      }

      .analytics-category-meta small {
        display: block;
        margin-top: 4px;
        color: var(--muted);
        font-size: 9px;
      }

      .analytics-category-value {
        text-align: right;
        color: #541023;
        font-size: 12px;
      }

      .analytics-bottom-grid {
        display: grid;
        grid-template-columns:
          repeat(
            2,
            minmax(0, 1fr)
          );
        gap: 18px;
        margin-top: 18px;
      }

      .analytics-table-wrap {
        overflow-x: auto;
      }

      .analytics-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 11px;
      }

      .analytics-table th {
        padding: 10px 8px;
        text-align: left;
        color: var(--muted);
        border-bottom: 1px solid var(--border);
        font-size: 9px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
      }

      .analytics-table td {
        padding: 12px 8px;
        border-bottom: 1px solid var(--border);
        color: #541023;
      }

      .analytics-status {
        display: inline-flex;
        padding: 5px 8px;
        border-radius: 999px;
        background: var(--brand-soft);
        color: var(--brand);
        font-size: 9px;
        font-weight: 700;
      }

      .analytics-empty {
        margin: 0;
        padding: 16px 0;
        color: var(--muted);
        font-size: 12px;
      }

      .analytics-state {
        min-height: 650px;
        display: grid;
        place-items: center;
        align-content: center;
        gap: 14px;
        background: #fbf8f6;
      }

      .analytics-spin {
        animation:
          analytics-spin
          0.9s linear infinite;
      }

      @keyframes analytics-spin {
        to {
          transform:
            rotate(360deg);
        }
      }

      @media (
        max-width: 1050px
      ) {
        .analytics-kpis {
          grid-template-columns:
            repeat(
              2,
              minmax(0, 1fr)
            );
        }

        .analytics-main-grid {
          grid-template-columns: 1fr;
        }
      }

      @media (
        max-width: 760px
      ) {
        .analytics-page {
          padding: 28px 18px 70px;
        }

        .analytics-header {
          flex-direction: column;
        }

        .analytics-bottom-grid {
          grid-template-columns: 1fr;
        }

        .analytics-category-row {
          grid-template-columns:
            minmax(120px, 1fr)
            minmax(130px, 1.4fr);
        }

        .analytics-category-value {
          grid-column: 2;
        }
      }

      @media (
        max-width: 520px
      ) {
        .analytics-kpis {
          grid-template-columns: 1fr;
        }

        .analytics-category-row {
          grid-template-columns: 1fr;
        }

        .analytics-category-value {
          grid-column: auto;
          text-align: left;
        }
      }
    `}</style>
  );
}