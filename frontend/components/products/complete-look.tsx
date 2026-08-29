import {
  CategorySection,
} from "@/components/products/category-section";

import {
  ProductCard,
} from "@/components/products/product-card";

import {
  CrossSellSection,
} from "@/components/products/cross-sell-section";

import type {
  CompleteLookPlan,
} from "@/lib/types/agent";

import type {
  Product,
} from "@/lib/types/product";

import {
  useShoppingStore,
} from "@/store/shopping-store";


export function CompleteLook({
  plan,
}: {
  plan: CompleteLookPlan;
}) {
  const {
    cart,
    setCart,
  } = useShoppingStore();

  const selectedByCategory =
    groupByCategory(
      plan.products
    );

  const alternativesByCategory =
    groupByCategory(
      plan.alternatives ?? []
    );

  return (
    <div className="complete-look">
      <section className="complete-look-section">
        <div className="complete-look-heading">
          <span>
            SELECTED FOR YOUR LOOK
          </span>

          <h2>
            AI&apos;s top picks
          </h2>

          <p>
            These products are currently
            selected for your active cart.
          </p>
        </div>

        <div className="complete-look-groups">
          {Object.entries(
            selectedByCategory
          ).map(
            ([
              category,
              products,
            ]) => (
              <CategorySection
                key={category}
                title={category}
                subtitle={
                  products.length === 1
                    ? "Selected recommendation"
                    : `${products.length} selected recommendations`
                }
              >
                {products.map(
                  (product) => (
                    <ProductCard
                      key={
                        product.product_id
                      }
                      product={
                        product
                      }
                      selected
                    />
                  )
                )}
              </CategorySection>
            )
          )}
        </div>
      </section>

      {cart && plan.cross_sell_suggestions?.length > 0 && (
        <CrossSellSection
          suggestions={plan.cross_sell_suggestions}
          cart={cart}
          onCartUpdated={setCart}
        />
      )}

      {plan.alternatives.length >
        0 && (
        <section className="complete-look-section complete-look-alternatives">
          <div className="complete-look-heading">
            <span>
              YOU MAY ALSO LIKE
            </span>

            <h2>
              More options from the catalog
            </h2>

            <p>
              These are alternative
              suggestions only. They are
              not automatically added to
              your cart.
            </p>
          </div>

          <div className="complete-look-groups">
            {Object.entries(
              alternativesByCategory
            ).map(
              ([
                category,
                products,
              ]) => (
                <CategorySection
                  key={`alternatives-${category}`}
                  title={category}
                  subtitle={`${products.length} alternative ${
                    products.length === 1
                      ? "option"
                      : "options"
                  }`}
                >
                  {products.map(
                    (product) => (
                      <ProductCard
                        key={
                          product.product_id
                        }
                        product={
                          product
                        }
                      />
                    )
                  )}
                </CategorySection>
              )
            )}
          </div>
        </section>
      )}

      <style jsx>{`
        .complete-look {
          display: grid;
          gap: 44px;
        }

        .complete-look-section {
          display: grid;
          gap: 23px;
        }

        .complete-look-heading {
          max-width: 650px;
        }

        .complete-look-heading
          > span {
          display: block;

          color: var(--brand);

          font-size: 10px;
          font-weight: 800;

          letter-spacing:
            0.11em;
        }

        .complete-look-heading h2 {
          margin: 6px 0 7px;

          font-size: 28px;
        }

        .complete-look-heading p {
          margin: 0;

          color: var(--muted);

          font-size: 13px;
          line-height: 1.6;
        }

        .complete-look-groups {
          display: grid;
          gap: 30px;
        }

        .complete-look-alternatives {
          padding-top: 32px;

          border-top:
            1px solid
            var(--border);
        }

        @media (
          max-width: 600px
        ) {
          .complete-look {
            gap: 34px;
          }

          .complete-look-heading h2 {
            font-size: 24px;
          }
        }
      `}</style>
    </div>
  );
}


function groupByCategory(
  products: Product[]
): Record<
  string,
  Product[]
> {
  return products.reduce<
    Record<
      string,
      Product[]
    >
  >(
    (
      output,
      product
    ) => {
      const category =
        product.category;

      if (
        !output[category]
      ) {
        output[category] = [];
      }

      output[
        category
      ].push(product);

      return output;
    },
    {}
  );
}