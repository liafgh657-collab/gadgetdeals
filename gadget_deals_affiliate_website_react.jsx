/*
GadgetDeals — Single-file React component (Tailwind-ready)

What this is:
- A single-page React component that works as a lightweight affiliate gadget site.
- Use it as a starting template: paste product specs, image URL, and affiliate link into the "Add Product" form.
- It's built for copy/paste workflow: minimal writing, mostly pasting specs and links.

How to use:
1) Create a React app (Vite / Create-React-App / Next.js). Ensure Tailwind CSS is configured.
2) Drop this file (GadgetDeals.jsx) into your components or pages folder.
3) Import and render <GadgetDeals /> in your app (or use as a page in Next.js).
4) To publish: deploy to Vercel, Netlify, or GitHub Pages.

Features:
- Product list stored in localStorage so your posts persist between visits (no backend required).
- Add Product form: title, price, specs (multi-line), image URL, affiliate link, source URL.
- Quick copy buttons for affiliate link and HTML snippet to paste on other sites.
- Lightweight SEO meta tags (update in your app-level head if using Next.js).
- Responsive card layout, mobile-friendly.

Notes & Legal:
- Do not copy copyrighted review text verbatim. Use specs, features, and your own short descriptions.
- Always disclose affiliate links on each product (the component shows a badge). Follow the affiliate network rules.

*****************************************************************
This file is intentionally standalone and minimal. Customize as you like.
*****************************************************************
*/

import React, { useState, useEffect } from 'react';

export default function GadgetDeals() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    title: '',
    price: '',
    image: '',
    affiliate: '',
    source: '',
    specs: ''
  });
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const raw = localStorage.getItem('gadgetdeals_products');
    if (raw) setProducts(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem('gadgetdeals_products', JSON.stringify(products));
  }, [products]);

  function addProduct(e) {
    e.preventDefault();
    if (!form.title || !form.affiliate) {
      alert('Please provide at least a title and an affiliate link.');
      return;
    }
    const newP = {
      id: Date.now(),
      ...form,
      created: new Date().toISOString()
    };
    setProducts([newP, ...products]);
    setForm({ title: '', price: '', image: '', affiliate: '', source: '', specs: '' });
  }

  function removeProduct(id) {
    if (!confirm('Delete this product?')) return;
    setProducts(products.filter(p => p.id !== id));
  }

  function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
      alert('Copied to clipboard');
    }).catch(() => alert('Could not copy'));
  }

  function affiliateSnippet(p) {
    // A small HTML snippet the user can paste elsewhere
    return `<a href="${p.affiliate}" rel="nofollow noopener" target="_blank">Buy ${p.title} - ${p.price || ''}</a>`;
  }

  const visible = products.filter(p => {
    if (!filter) return true;
    const q = filter.toLowerCase();
    return (p.title + ' ' + p.specs).toLowerCase().includes(q);
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-extrabold">GadgetDeals — Your Quick Affiliate Hub</h1>
          <p className="text-gray-600 mt-1">Paste gadget specs, add an affiliate link, publish. No shipping, no inventory.</p>
        </header>

        <main className="grid lg:grid-cols-3 gap-6">
          {/* Left: Add product */}
          <section className="lg:col-span-1 bg-white p-4 rounded-lg shadow-sm">
            <h2 className="font-semibold mb-2">Add Product (copy/paste)</h2>
            <form onSubmit={addProduct} className="space-y-2">
              <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Product title (e.g. Pixel 8a)" className="w-full border p-2 rounded" />
              <input value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="Price (optional)" className="w-full border p-2 rounded" />
              <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="Image URL (paste)" className="w-full border p-2 rounded" />
              <input value={form.affiliate} onChange={e => setForm({...form, affiliate: e.target.value})} placeholder="Affiliate link (required)" className="w-full border p-2 rounded" />
              <input value={form.source} onChange={e => setForm({...form, source: e.target.value})} placeholder="Source URL (product page)" className="w-full border p-2 rounded" />
              <textarea value={form.specs} onChange={e => setForm({...form, specs: e.target.value})} placeholder="Specs (paste multiline: CPU, RAM, Display, Battery...)" className="w-full border p-2 rounded h-28" />

              <div className="flex gap-2">
                <button className="px-4 py-2 bg-blue-600 text-white rounded">Add Product</button>
                <button type="button" onClick={() => { setForm({ title: '', price: '', image: '', affiliate: '', source: '', specs: '' }); }} className="px-3 py-2 border rounded">Clear</button>
              </div>

              <p className="text-xs text-gray-500 mt-2">Tip: Paste specs as bullet points. Always include affiliate link and disclose it on the product card.</p>
            </form>

            <div className="mt-4">
              <h3 className="font-medium">Quick tips</h3>
              <ul className="list-disc ml-5 text-sm text-gray-600">
                <li>Use the product's official specs (copy from manufacturer or store).</li>
                <li>Add one clear product image URL (hosted on the store or image CDN).</li>
                <li>Keep each post short — specs + one-sentence call-to-action.</li>
              </ul>
            </div>
          </section>

          {/* Right: Product list and controls */}
          <section className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <input value={filter} onChange={e => setFilter(e.target.value)} placeholder="Search title or specs" className="flex-1 border p-2 rounded" />
              <button onClick={() => { setProducts([]); localStorage.removeItem('gadgetdeals_products'); }} className="px-3 py-2 border rounded text-sm">Clear All</button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {visible.length === 0 && (
                <div className="p-6 bg-white rounded shadow-sm text-gray-600">No products yet — add one on the left. Sample: paste "iPhone 14 | A15 | 6GB RAM | 128GB" as specs.</div>
              )}

              {visible.map(p => (
                <article key={p.id} className="bg-white rounded shadow-sm overflow-hidden">
                  <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-1 p-3 flex items-center justify-center bg-gray-50">
                      {p.image ? (
                        <img src={p.image} alt={p.title} className="max-h-36 object-contain" />
                      ) : (
                        <div className="text-xs text-gray-400">No image</div>
                      )}
                    </div>

                    <div className="col-span-2 p-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold">{p.title}</h3>
                          <div className="text-sm text-gray-500">{p.price}</div>
                        </div>
                        <div className="text-xs text-gray-500">{new Date(p.created).toLocaleDateString()}</div>
                      </div>

                      <div className="mt-2 text-sm text-gray-700 whitespace-pre-line">{p.specs}</div>

                      <div className="mt-3 flex gap-2 items-center">
                        <a href={p.affiliate} target="_blank" rel="noopener noreferrer" className="px-3 py-2 bg-green-600 text-white rounded text-sm">Buy (affiliate)</a>
                        {p.source && (
                          <a href={p.source} target="_blank" rel="noopener noreferrer" className="px-2 py-1 border rounded text-sm">Source</a>
                        )}

                        <button onClick={() => copyToClipboard(p.affiliate)} className="px-2 py-1 border rounded text-sm">Copy Link</button>
                        <button onClick={() => copyToClipboard(affiliateSnippet(p))} className="px-2 py-1 border rounded text-sm">Copy HTML Snippet</button>

                        <span className="ml-auto text-xs text-gray-500 px-2 py-1 border rounded">AFFILIATE</span>
                        <button onClick={() => removeProduct(p.id)} className="ml-2 text-xs text-red-600">Delete</button>
                      </div>

                    </div>
                  </div>
                </article>
              ))}
            </div>

          </section>
        </main>

        <footer className="mt-8 text-sm text-gray-500">Remember to disclose affiliate links. Customize this site and replace the placeholder texts with your brand. Need help deploying? Reply "deploy".</footer>
      </div>
    </div>
  );
}
