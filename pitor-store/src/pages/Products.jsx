import { useSearchParams } from "react-router-dom";
import { categories } from "../data/products.js";
import useApi from "../hooks/useApi.js";
import Status from "../components/Status.jsx";
import ProductCard from "../components/ProductCard.jsx";
import Pagination from "../components/Pagination.jsx";

const PAGE_SIZE = 24;
export default function Products() {
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const category = params.get("category") || "";
  const sort = params.get("sort") || "featured";
  const maxPrice = Number(params.get("max")) || 400;
  const minRating = Number(params.get("rating")) || 0;
  const page = Math.max(1, Number(params.get("page")) || 1);

  // Update one or more params; reset to page 1 unless page itself is changing.
  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries(changes).forEach(([k, v]) => (v === "" || v == null ? next.delete(k) : next.set(k, v)));
    if (!("page" in changes)) next.delete("page");
    setParams(next);
  };

  // Filtering, sorting and pagination all happen on the server (MongoDB).
  const query = new URLSearchParams({ sort, page, limit: PAGE_SIZE });
  if (q) query.set("q", q);
  if (category) query.set("category", category);
  if (maxPrice < 400) query.set("max", maxPrice);
  if (minRating) query.set("rating", minRating);
  const { data, loading, error } = useApi(`/products?${query}`);
  const visible = data?.products ?? [];
  const total = data?.total ?? 0;
  const current = data?.page ?? page;
  const totalPages = data?.totalPages ?? 1;

  return (
    <div className="container listing">
      <aside className="filters card">
        <h2>Filters</h2>
        <label>Category
          <select value={category} onChange={(e) => update({ category: e.target.value })}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>Max price: ${maxPrice}
          <input type="range" min="10" max="400" step="5" value={maxPrice} onChange={(e) => update({ max: e.target.value === "400" ? "" : e.target.value })} />
        </label>
        <label>Minimum rating
          <select value={minRating} onChange={(e) => update({ rating: e.target.value === "0" ? "" : e.target.value })}>
            <option value="0">Any</option>
            <option value="4">4★ & up</option>
            <option value="4.5">4.5★ & up</option>
          </select>
        </label>
        <button className="btn btn-outline" onClick={() => setParams({})}>Clear filters</button>
      </aside>

      <section>
        <div className="toolbar">
          <p>{total} product{total !== 1 && "s"}{q && <> for “{q}”</>}</p>
          <label className="sort">Sort by
            <select value={sort} onChange={(e) => update({ sort: e.target.value === "featured" ? "" : e.target.value })}>
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>

        <Status loading={loading} error={error} />
        {!loading && !error && visible.length === 0 ? (
          <div className="empty"><h3>No products match your search</h3><p>Try a different keyword or clear the filters.</p></div>
        ) : (
          <div className="grid grid-4" style={{ opacity: loading ? 0.5 : 1 }}>{visible.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        )}
        <Pagination page={current} totalPages={totalPages} onChange={(n) => update({ page: String(n) })} />
      </section>
    </div>
  );
}
