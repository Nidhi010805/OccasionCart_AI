import {
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import {
  ProductImage,
} from "@/components/products/product-image";

import {
  formatINR,
} from "@/lib/utils/currency";

import type {
  Product,
} from "@/lib/types/product";


export function ProductCard({
  product,
  selected = false,
}: {
  product: Product;
  selected?: boolean;
}) {
  return (
    <article
      className={`product-card ${
        selected
          ? "product-card-selected"
          : ""
      }`}
    >
      <div className="product-card-image-wrap">
        <ProductImage
          imageUrl={
            product.image_url
          }
          name={
            product.name
          }
          category={
            product.category
          }
          size="lg"
        />

        {selected && (
          <div className="product-selected-badge">
            <CheckCircle2
              size={12}
            />
            Selected
          </div>
        )}
      </div>

      <div className="product-card-body">
        <div className="product-card-top">
          <span className="product-card-category">
            {product.category}
          </span>

          <small>
            {product.sku}
          </small>
        </div>

        <h3>
          {product.name}
        </h3>

        <div className="product-card-meta">
          {product.primary_color && (
            <span>
              {
                product.primary_color
              }
            </span>
          )}

          {product.quantity >
            1 && (
            <span>
              Qty{" "}
              {
                product.quantity
              }
            </span>
          )}
        </div>

        {product.reason && (
          <div className="product-card-reason">
            <div className="product-card-reason-label">
              <Sparkles size={11} />
              {selected
                ? "Why this works"
                : "Why consider this"}
            </div>

            <p>
              {product.reason}
            </p>
          </div>
        )}

        <div className="product-card-bottom">
          <strong>
            {formatINR(
              product.price_paise *
                product.quantity
            )}
          </strong>

          <span>
            {selected
              ? "In your look"
              : "Alternative"}
          </span>
        </div>
      </div>

      <style jsx>{`
        .product-card {
          position: relative;

          min-width: 0;

          display: grid;

          grid-template-columns:
            110px
            minmax(0, 1fr);

          gap: 17px;

          padding: 16px;

          border:
            1px solid
            var(--border);

          border-radius: 17px;

          background: #fffdfb;

          transition:
            transform 160ms ease,
            box-shadow 160ms ease,
            border-color 160ms ease;
        }

        .product-card:hover {
          transform:
            translateY(-2px);

          border-color:
            #d9c5c1;

          box-shadow:
            var(--shadow-soft);
        }

        .product-card-selected {
          border-color:
            #d4b9c1;

          background:
            linear-gradient(
              135deg,
              #fffdfb,
              #fff9fa
            );
        }

        .product-card-image-wrap {
          position: relative;
        }

        .product-selected-badge {
          position: absolute;

          left: 7px;
          bottom: 7px;

          display: inline-flex;
          align-items: center;
          gap: 4px;

          padding:
            4px 7px;

          border-radius:
            999px;

          background:
            rgba(
              255,
              255,
              255,
              0.94
            );

          color:
            var(--success);

          font-size: 9px;
          font-weight: 800;
        }

        .product-card-body {
          min-width: 0;
        }

        .product-card-top {
          display: flex;

          justify-content:
            space-between;

          gap: 10px;

          align-items: center;
        }

        .product-card-category {
          color:
            var(--brand);

          font-size: 9px;
          font-weight: 800;

          letter-spacing:
            0.1em;
        }

        .product-card-top small {
          color:
            var(--muted);

          font-size: 9px;
        }

        .product-card h3 {
          margin:
            5px 0 6px;

          font-size: 19px;
          line-height: 1.3;
        }

        .product-card-meta {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .product-card-meta span {
          padding:
            4px 7px;

          border:
            1px solid
            var(--border);

          border-radius:
            999px;

          color:
            var(--muted);

          font-size: 9px;

          text-transform:
            capitalize;
        }

        .product-card-reason {
          margin:
            10px 0 0;

          padding-top: 9px;

          border-top:
            1px solid
            var(--border);
        }

        .product-card-reason-label {
          display: flex;

          align-items: center;

          gap: 5px;

          color:
            var(--brand);

          font-size: 9px;

          font-weight: 800;

          letter-spacing:
            0.1em;

          text-transform:
            uppercase;
        }

        .product-card-reason p {
          margin:
            4px 0 0;

          color:
            var(--muted);

          font-size: 11px;

          line-height: 1.55;
        }

        .product-card-bottom {
          display: flex;

          justify-content:
            space-between;

          align-items: center;

          gap: 12px;

          margin-top: 15px;
        }

        .product-card-bottom
          strong {
          color:
            var(--foreground);

          font-size: 15px;
        }

        .product-card-bottom
          > span {
          color:
            var(--muted);

          font-size: 9px;
        }

        .product-card-selected
          .product-card-bottom
          > span {
          color:
            var(--success);

          font-weight: 700;
        }

        @media (
          max-width: 520px
        ) {
          .product-card {
            grid-template-columns:
              84px
              minmax(0, 1fr);
          }

          .product-card-image-wrap
            :global(
              .product-image
            ) {
            width:
              84px !important;

            height:
              84px !important;
          }

          .product-card h3 {
            font-size: 17px;
          }

          .product-card-reason {
            grid-column:
              1 / -1;
          }
        }
      `}</style>
    </article>
  );
}