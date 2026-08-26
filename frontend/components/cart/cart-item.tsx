import {
  ProductImage,
} from "@/components/products/product-image";


import {
  formatINR,
} from "@/lib/utils/currency";

import type {
  AgentCartItem,
} from "@/lib/types/agent";

export function CartItem({
  item,
}: {
  item: AgentCartItem;
}) {
  return (
    <article className="cart-product-item">
      <ProductImage
        imageUrl={
          item.image_url
        }
        name={item.name}
        category={
          item.category
        }
        size="md"
      />

      <div className="cart-product-info">
        <span>
          {item.category}
        </span>

        <h3>
          {item.name}
        </h3>

        <div>
          {item.primary_color && (
            <small>
              {
                item.primary_color
              }
            </small>
          )}

          <small>
            {item.sku}
          </small>

          {item.quantity >
            1 && (
            <small>
              Qty{" "}
              {
                item.quantity
              }
            </small>
          )}
        </div>
      </div>

      <strong className="cart-product-price">
        {formatINR(
          item.line_total_paise
        )}
      </strong>

      <style jsx>{`
        .cart-product-item {
          display: grid;

          grid-template-columns:
            auto
            minmax(0, 1fr)
            auto;

          gap: 14px;
          align-items: center;

          padding: 14px;

          border: 1px solid
            var(--border);

          border-radius: 14px;

          background: #fffdfb;
        }

        .cart-product-info {
          min-width: 0;
        }

        .cart-product-info
          > span {
          color: var(--brand);

          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
        }

        .cart-product-info h3 {
          margin: 4px 0 6px;

          font-size: 17px;
        }

        .cart-product-info
          > div {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .cart-product-info small {
          color: var(--muted);
          font-size: 11px;
        }

        .cart-product-info
          small:not(:last-child)::after {
          content: " •";
        }

        .cart-product-price {
          white-space: nowrap;
          font-size: 14px;
        }

        @media (
          max-width: 520px
        ) {
          .cart-product-item {
            grid-template-columns:
              auto
              minmax(0, 1fr);
          }

          .cart-product-price {
            grid-column: 2;
          }
        }
      `}</style>
    </article>
  );
}