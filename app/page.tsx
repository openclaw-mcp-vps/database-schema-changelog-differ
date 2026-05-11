export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded px-3 py-1 text-xs text-[#58a6ff] mb-6">
          developer-tools
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Auto-generate database<br />
          <span className="text-[#58a6ff]">migration changelogs</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Connect to staging and production databases, detect schema drift, and get human-readable changelog entries — automatically.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-3 rounded hover:bg-[#79b8ff] transition-colors"
        >
          Get SchemaLog — $19/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-left text-sm">
          <div className="text-[#8b949e] mb-2">## Changelog — 2024-01-15</div>
          <div className="text-[#3fb950]">+ users.last_login_at TIMESTAMP added</div>
          <div className="text-[#3fb950]">+ orders.discount_code VARCHAR(50) added</div>
          <div className="text-[#f85149]">- products.legacy_sku column removed</div>
          <div className="text-[#e3b341]">~ sessions.token VARCHAR(255) → TEXT</div>
        </div>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: "⚡", title: "Live Diff", desc: "SQL introspection on every check" },
          { icon: "📋", title: "Markdown Output", desc: "Copy-paste ready changelogs" },
          { icon: "🔔", title: "Drift Alerts", desc: "Notify your team instantly" }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-center">
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-white font-semibold text-sm mb-1">{f.title}</div>
            <div className="text-[#8b949e] text-xs">{f.desc}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold text-sm mb-2">PRO</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited database connections",
              "Automated schema snapshots",
              "Markdown changelog generation",
              "Slack & email drift alerts",
              "30-day snapshot history"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#3fb950]">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded hover:bg-[#79b8ff] transition-colors"
          >
            Start now
          </a>
          <p className="text-[#8b949e] text-xs mt-3">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which databases are supported?",
              a: "PostgreSQL, MySQL, and SQLite are supported. Connect via standard connection strings — no agents or plugins required."
            },
            {
              q: "Is my connection string stored securely?",
              a: "Connection strings are encrypted at rest using AES-256. We never log or expose credentials, and you can revoke access at any time."
            },
            {
              q: "How often are schemas checked?",
              a: "Schemas are checked every 15 minutes by default. You can configure the interval or trigger a manual diff at any time from the dashboard."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <div className="text-white font-semibold mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} SchemaLog. Built for engineering teams.
      </footer>
    </main>
  );
}
