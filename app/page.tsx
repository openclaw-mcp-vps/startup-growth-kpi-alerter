export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For Startup Founders &amp; CFOs
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Alert When Startup Metrics<br />
          <span className="text-[#58a6ff]">Hit Danger Zones</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Monitor CAC, LTV, burn rate, and runway in one dashboard. Get instant email and Slack alerts the moment a KPI crosses a critical threshold — before it becomes a crisis.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Monitoring — $79/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">Cancel anytime. No setup fees.</p>

        {/* Metric badges */}
        <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
          {[
            { label: 'CAC', value: '$312', status: 'danger', note: '↑ 18% MoM' },
            { label: 'LTV', value: '$1,840', status: 'ok', note: '↑ 4% MoM' },
            { label: 'Burn Rate', value: '$48k/mo', status: 'warn', note: '↑ 9% MoM' },
            { label: 'Runway', value: '7 mo', status: 'danger', note: '↓ 2 mo' },
          ].map((m) => (
            <div key={m.label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <p className="text-xs text-[#8b949e] mb-1">{m.label}</p>
              <p className="text-xl font-bold text-white">{m.value}</p>
              <p className={`text-xs mt-1 font-medium ${
                m.status === 'danger' ? 'text-red-400' : m.status === 'warn' ? 'text-yellow-400' : 'text-green-400'
              }`}>{m.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/5">
          <p className="text-[#58a6ff] text-sm font-semibold uppercase tracking-widest mb-2">All-Inclusive Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$79<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay ahead of KPI disasters</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Track CAC, LTV, burn rate & runway',
              'Custom alert thresholds per metric',
              'Email & Slack notifications',
              'CSV upload + API integrations',
              'Historical trend charts',
              'Unlimited team members',
            ].map((f) => (
              <li key={f} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started Now
          </a>
          <p className="mt-3 text-xs text-[#8b949e]">Powered by Lemon Squeezy · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-5">
          {[
            {
              q: 'How do I connect my data?',
              a: 'You can enter metrics manually, upload a CSV, or connect via our REST API. Integrations with Stripe and QuickBooks are included.',
            },
            {
              q: 'How do alerts work?',
              a: 'Set a threshold for any metric (e.g., runway < 6 months). When a data update crosses that threshold, you receive an immediate email and/or Slack message.',
            },
            {
              q: 'Can I cancel my subscription?',
              a: 'Yes. Cancel anytime from your billing portal — no questions asked. You keep access until the end of your billing period.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{item.q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Startup Growth KPI Alerter. All rights reserved.
      </footer>
    </main>
  )
}
