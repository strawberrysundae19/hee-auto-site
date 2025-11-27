import React, { useState } from "react";

function HeeAutoPreview() {
  const [chatOpen, setChatOpen] = useState(true);
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text:
        "Hi! I’m Ah Ong, your automotive expert assistant. How can I help you find the right parts today?",
    },
  ]);
  const [draft, setDraft] = useState("");

  const products = [
    {
      id: 1,
      sku: "#BP-2024-001",
      name: "Premium Ceramic Brake Pads Set",
      tags: ["Toyota", "Honda", "Mazda"],
      price: 89.99,
      cta: "Add to Cart",
      mode: "cart",
    },
    {
      id: 2,
      sku: "#OF-2024-845",
      name: "High Performance Oil Filter",
      tags: ["Ford", "Chevrolet", "Dodge"],
      price: 24.99,
      cta: "Add to Cart",
      mode: "cart",
    },
    {
      id: 3,
      sku: "#TB-2024-089",
      name: "Engine Timing Belt Kit",
      tags: ["Honda", "Acura", "Subaru"],
      price: 159.99,
      cta: "WhatsApp Inquiry",
      mode: "whatsapp",
    },
    {
      id: 4,
      sku: "#AT-2024-112",
      name: "Air Intake System Complete",
      tags: ["BMW", "Mercedes", "Audi"],
      price: 229.99,
      cta: "WhatsApp Inquiry",
      mode: "whatsapp",
    },
  ];

  const WHATSAPP_NUMBER = "60124763805";

  const sendMessage = () => {
    const text = draft.trim();
    if (!text) return;
    const reply =
      "Got it. To give proper part suggestions, send me this in one line: brand + model + year + engine size, and describe the symptom (noise, vibration, leak, warning light, etc.).";
    setMessages((prev) => [
      ...prev,
      { role: "user", text },
      { role: "bot", text: reply },
    ]);
    setDraft("");
  };

  const openWhatsApp = (message) => {
    const url =
      "https://wa.me/" +
      WHATSAPP_NUMBER +
      "?text=" +
      encodeURIComponent(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-slate-900 font-sans">
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto flex items-center gap-4 px-6 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold grid place-items-center text-sm">
              HA
            </div>
            <div className="font-semibold text-sm">Hee Auto</div>
          </div>
          <div className="flex-1 flex justify-center">
            <div className="w-full max-w-xl relative">
              <input
                className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                placeholder="Search by part number, vehicle, or category..."
              />
            </div>
          </div>
          <div className="hidden md:flex items-center gap-3 text-xs text-slate-600">
            <button className="px-3 py-1.5 rounded-full border border-slate-200 hover:bg-slate-50">
              Browse Parts
            </button>
            <button
              className="px-3 py-1.5 rounded-full bg-orange-500 text-white font-medium"
              onClick={() => setChatOpen(true)}
            >
              Talk to Ah Ong
            </button>
          </div>
        </div>
      </header>

      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col gap-8">
          <div className="grid md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Find The Right Parts, Fast
              </h1>
              <p className="mt-3 text-sm md:text-base text-slate-200 max-w-xl">
                AI-powered assistance + 10,000+ genuine spare parts. Get instant
                recommendations, check compatibility, and order via WhatsApp in
                a few taps.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <button className="inline-flex items-center gap-2 rounded-full bg-orange-500 text-white px-4 py-2 font-medium">
                  <span>Browse Parts</span>
                </button>
                <button
                  className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-slate-600 px-4 py-2 text-slate-50"
                  onClick={() => setChatOpen(true)}
                >
                  Talk to Ah Ong
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-300">
                <span>• Fast Delivery</span>
                <span>• Genuine Parts</span>
                <span>• Expert Support</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden border border-slate-700 bg-slate-800/70 shadow-xl">
              <div className="h-56 bg-slate-700" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-4">
          Shop by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm">
          {[
            "Engine Parts",
            "Brake Systems",
            "Filters",
            "Electrical",
            "Suspension",
            "Body Parts",
          ].map((c) => (
            <div
              key={c}
              className="rounded-xl bg-white border border-slate-200 shadow-sm px-3 py-4 text-center hover:shadow-md transition"
            >
              <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-orange-50 grid place-items-center text-orange-400 text-lg">
                •
              </div>
              <div className="font-medium text-xs md:text-sm text-slate-800">
                {c}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border-t border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-8">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-center text-sm text-slate-700">
            <div>
              <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-orange-50 grid place-items-center text-orange-400 text-xl">
                🔍
              </div>
              <div className="font-semibold mb-1">1. Browse or Search</div>
              <p className="text-xs md:text-sm text-slate-600">
                Find parts by category, part number, or vehicle compatibility.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-orange-50 grid place-items-center text-orange-400 text-xl">
                💬
              </div>
              <div className="font-semibold mb-1">2. Ask Ah Ong</div>
              <p className="text-xs md:text-sm text-slate-600">
                Get AI-powered recommendations and expert guidance before you
                buy.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 mx-auto mb-3 rounded-full bg-orange-50 grid place-items-center text-orange-400 text-xl">
                🛒
              </div>
              <div className="font-semibold mb-1">3. Buy or Inquire</div>
              <p className="text-xs md:text-sm text-slate-600">
                Add to cart instantly or contact us via WhatsApp for special
                orders.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-10">
        <h2 className="text-xl md:text-2xl font-semibold text-slate-900 mb-6">
          Featured Products
        </h2>
        <div className="grid md:grid-cols-4 gap-6">
          {products.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-slate-200" />
              <div className="px-4 pt-3 pb-4 flex flex-col flex-1">
                <div className="text-[11px] text-slate-500 mb-1">{p.sku}</div>
                <h3 className="text-sm font-semibold text-slate-900 mb-1">
                  {p.name}
                </h3>
                <div className="flex flex-wrap gap-1 mb-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto">
                  <div className="text-orange-500 font-bold text-base mb-2">
                    ${p.price.toFixed(2)}
                  </div>
                  {p.mode === "cart" ? (
                    <button
                      className="w-full rounded-md bg-orange-500 text-white text-xs font-semibold py-2 flex items-center justify-center gap-1"
                      onClick={() =>
                        alert(
                          `Add to cart: ${p.name}. In a real build this would hit your cart API.`,
                        )
                      }
                    >
                      <span>🛒</span>
                      <span>{p.cta}</span>
                    </button>
                  ) : (
                    <button
                      className="w-full rounded-md border border-slate-300 text-xs font-semibold py-2 flex items-center justify-center gap-1 text-slate-700"
                      onClick={() =>
                        openWhatsApp(
                          `Hi, I’d like to ask about ${p.name} (${p.sku}). My car model/year is _____.`,
                        )
                      }
                    >
                      <span>🟢</span>
                      <span>{p.cta}</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} Hee Auto. All rights reserved.</span>
          <span>Fast parts • Fair prices • Friendly support</span>
        </div>
      </footer>

      <button
        className="fixed bottom-5 right-5 w-12 h-12 rounded-full bg-[#25D366] shadow-lg flex items-center justify-center text-white text-2xl"
        onClick={() =>
          openWhatsApp(
            "Hi Hee Auto, I’d like to inquire about spare parts and availability.",
          )
        }
        aria-label="Chat on WhatsApp"
      >
        💬
      </button>

      {chatOpen && (
        <section className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col z-30">
          <header className="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-orange-500 text-white font-semibold grid place-items-center text-sm">
                AO
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">Ah Ong</div>
                <div className="text-[11px] text-slate-500">Automotive Expert</div>
              </div>
            </div>
            <button
              className="text-slate-400 hover:text-slate-700 text-lg"
              onClick={() => setChatOpen(false)}
            >
              ×
            </button>
          </header>
          <div className="flex-1 px-4 py-3 overflow-y-auto bg-slate-50/60">
            <div className="flex flex-col gap-2 text-xs">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3 py-2 whitespace-pre-wrap ${
                    m.role === "bot"
                      ? "bg-white text-slate-800 self-start border border-slate-200"
                      : "bg-orange-500 text-white self-end"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
          </div>
          <div className="border-t border-slate-200 px-3 py-2 bg-white">
            <div className="flex items-center gap-2">
              <input
                className="flex-1 rounded-full border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-orange-400"
                placeholder="Ask about parts, compatibility..."
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
              />
              <button
                className="rounded-full bg-orange-500 text-white text-xs font-semibold px-3 py-2"
                onClick={sendMessage}
              >
                Send
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default function App() {
  return <HeeAutoPreview />;
}
