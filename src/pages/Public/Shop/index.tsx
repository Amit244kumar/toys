import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { PageHeading, EmptyState } from "@/Components/Common/Sections";
import { ProductCard } from "@/Components/Common/ProductCard";
import { useStore } from "@/Components/Common/Store";
import { ages } from "@/helpers/demo-data";
import { useAdminData } from "@/Components/Admin/AdminStore";
import { filterProducts } from "@/helpers/commerce";
import { Button } from "@/Components/UI/button";
export default function Shop() {
  const { categories } = useAdminData();
  const { products } = useStore();
  const [params, setParams] = useSearchParams(),
    [showFilters, setShowFilters] = useState(false);
  const category = params.get("category") || "",
    age = params.get("age") || "",
    q = params.get("q") || "",
    max = Number(params.get("max") || 0),
    brand = params.get("brand") || "",
    inStock = params.get("stock") === "true",
    sort = params.get("sort") || "popular";
  const update = (key: string, value: string) =>
    setParams((old) => {
      const next = new URLSearchParams(old);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    });
  const result = filterProducts(products, { category, age, search: q, max, brand, inStock, sort });
  return (
    <div className="container page">
      <PageHeading
        eyebrow="A TOY FOR EVERY LITTLE ADVENTURE"
        title={
          category
            ? categories.find((c) => c.id === category)?.name || "Find their kind of fun."
            : "Find their kind of fun."
        }
        description="Thoughtfully picked for curious little minds. Endlessly good for playtime."
      />
      <div className="shop-toolbar">
        <span>
          {result.length} little wonders {q && `for “${q}”`}
        </span>
        <div>
          <Button
            variant="secondary"
            className="filter-toggle"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={17} />
            Filters
          </Button>
          <label className="sort-select">
            <span className="sr-only">Sort products</span>
            <select value={sort} onChange={(e) => update("sort", e.target.value)}>
              <option value="popular">Sort: Popular</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="newest">Newest discoveries</option>
              <option value="rating">Best rated</option>
            </select>
          </label>
        </div>
      </div>
      <div className="shop-layout">
        <aside className={`shop-filters ${showFilters ? "filters-open" : ""}`}>
          <div className="filter-heading">
            <h2>Find a happy match</h2>
            <button
              className="icon-button filter-toggle"
              onClick={() => setShowFilters(false)}
              aria-label="Close filters"
            >
              <X />
            </button>
          </div>
          <label className="filter-search">
            <Search size={17} />
            <input
              aria-label="Search catalog"
              placeholder="Search toys"
              value={q}
              onChange={(e) => update("q", e.target.value)}
            />
          </label>
          <fieldset>
            <legend>Ways to play</legend>
            <select
              aria-label="Category"
              value={category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option value="">All categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </fieldset>
          <fieldset>
            <legend>Little stages</legend>
            {[{ value: "", sub: "All ages" }, ...ages].map((a) => (
              <label key={a.value}>
                <input
                  type="radio"
                  name="age"
                  checked={a.value === age}
                  onChange={() => update("age", a.value)}
                />
                {a.sub}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>A happy little budget</legend>
            <select
              aria-label="Price range"
              value={max}
              onChange={(e) => update("max", e.target.value)}
            >
              <option value="0">Any budget</option>
              <option value="500">Under ₹500</option>
              <option value="1000">Under ₹1,000</option>
              <option value="1500">Under ₹1,500</option>
            </select>
          </fieldset>
          <fieldset>
            <legend>Brand</legend>
            <select
              aria-label="Brand"
              value={brand}
              onChange={(e) => update("brand", e.target.value)}
            >
              <option value="">All brands</option>
              {[...new Set(products.map((p) => p.brand))].map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </fieldset>
          <label className="check-label">
            <input
              type="checkbox"
              checked={inStock}
              onChange={(e) => update("stock", e.target.checked ? "true" : "")}
            />
            In stock & ready to play
          </label>
          <button
            className="text-link clear-filters"
            onClick={() => {
              setParams({});
              setShowFilters(false);
            }}
          >
            Clear all filters
          </button>
        </aside>
        <div>
          {result.length ? (
            <div className="product-grid shop-products">
              {result.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <EmptyState
              kind="rocket"
              title="A little detour in the toy box."
              description="No toys match this combination. Try another age, category or search."
              to="/shop"
              label="Explore all toys"
            />
          )}
        </div>
      </div>
    </div>
  );
}
