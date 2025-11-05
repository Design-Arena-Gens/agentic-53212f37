"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";

function ProductCard({ product }) {
  return (
    <article className="editorial-card group">
      <a href={product.url} target="_blank" rel="noreferrer noopener" className="block">
        <div className="relative aspect-[4/3] bg-zinc-100">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.title}
              fill
              sizes="(min-width: 768px) 33vw, 100vw"
              className="object-cover"
            />
          ) : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
        </div>
        <div className="p-4">
          <h3 className="editorial-title line-clamp-2">{product.title}</h3>
          <div className="mt-2 flex items-center justify-between">
            <span className="editorial-price">{product.price || "Consultar"}</span>
            <span className="text-[10px] uppercase tracking-wider text-zinc-500">PromeChi</span>
          </div>
        </div>
      </a>
    </article>
  );
}

export default function Products() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [products, setProducts] = useState([]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/products", { next: { revalidate: 3600 } });
        if (!res.ok) throw new Error("No se pudo cargar el cat?logo");
        const data = await res.json();
        if (!cancelled) setProducts(data.products || []);
      } catch (e) {
        if (!cancelled) setError(e.message || "Error de red");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => { cancelled = true; };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      (p.title || "").toLowerCase().includes(q) ||
      (p.price || "").toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Buscar productos..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded-md border border-zinc-300/80 bg-white px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500">?K</span>
        </div>
        <div className="text-xs text-zinc-600 hidden md:block">
          {filtered.length} resultados
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="editorial-card animate-pulse">
              <div className="aspect-[4/3] bg-zinc-200" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-zinc-200 rounded w-3/4" />
                <div className="h-4 bg-zinc-200 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {filtered.map((p) => (
            <ProductCard key={p.url} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
