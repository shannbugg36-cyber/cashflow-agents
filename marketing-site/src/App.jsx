import { useState } from 'react'

function App() {
  const [mobileOpen, setMobileOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  return (
    <div className="min-h-screen bg-dark-950 text-white font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-950/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-xs">
                CF
              </div>
              <span className="text-lg font-bold tracking-tight">
                CashFlow <span className="text-brand-500">Agents</span>
              </span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollTo('features')} className="text-sm text-gray-400 hover:text-white transition-colors">Features</button>
              <button onClick={() => scrollTo('pricing')} className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</button>
              <button onClick={() => scrollTo('cta')} className="text-sm bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 text-white px-5 py-2.5 rounded-lg font-medium transition-all duration-200 glow-blue">
                Book a Demo
              </button>
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-gray-400 hover:text-white p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/5 bg-dark-900/95 backdrop-blur-xl">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollTo('features')} className="block w-full text-left text-sm text-gray-400 hover:text-white py-2 transition-colors">Features</button>
              <button onClick={() => scrollTo('pricing')} className="block w-full text-left text-sm text-gray-400 hover:text-white py-2 transition-colors">Pricing</button>
              <button onClick={() => scrollTo('cta')} className="block w-full text-center bg-gradient-to-r from-brand-500 to-accent-500 text-white px-5 py-3 rounded-lg font-medium">
                Book a Demo
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-brand-500/10 blur-[120px] animate-blob" />
          <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent-500/10 blur-[120px] animate-blob animation-delay-2000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/5 blur-[150px] animate-blob animation-delay-4000" />
        </div>

        {/* Background image overlay */}
        <div className="absolute inset-0 opacity-[0.08]">
          <img
            src="/images/hero-bg.jpg"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse" />
              AI Sales Agents — Now Available
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight mb-6">
              Your Full Outbound Sales Team.{' '}
              <span className="text-gradient">10x Cheaper.</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Deploy custom AI sales agents that handle prospecting, multi-channel outreach,
              smart follow-ups, and meeting booking — across email, LinkedIn, and SMS.
              Always on. Never drops a lead.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => scrollTo('cta')} className="w-full sm:w-auto bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 text-white px-8 py-4 rounded-xl font-semibold text-base transition-all duration-200 glow-blue inline-flex items-center justify-center gap-2">
                Book a Demo
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
              <button onClick={() => scrollTo('features')} className="w-full sm:w-auto text-gray-400 hover:text-white px-8 py-4 rounded-xl font-medium border border-white/10 hover:border-white/20 transition-all duration-200">
                See How It Works
              </button>
            </div>

            {/* Social proof */}
            <div className="mt-16 flex flex-col items-center gap-4">
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Trusted by B2B Teams</p>
              <div className="flex flex-wrap items-center justify-center gap-8 opacity-50">
                {['SaaS Co', 'TechFlow', 'DataPulse', 'GrowthLab', 'CloudPeak'].map((name) => (
                  <span key={name} className="text-lg font-bold text-gray-600">{name}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900/50 to-dark-950 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              The Complete Outbound Engine
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Four pillars power your pipeline. One AI agent handles it all.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">

            {/* Feature 1: Prospecting */}
            <div className="gradient-border p-6 sm:p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-brand-500/10 mb-5 flex items-center justify-center overflow-hidden">
                <img src="/images/feature-prospecting.jpg" alt="" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
              </div>
              <h3 className="text-xl font-bold mb-3">Intelligent Prospecting</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                AI agents research your ICP, identify ideal decision-makers, and build targeted lead
                lists from public data sources. No more manual LinkedIn hunting or outdated spreadsheets.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  ICP-based lead targeting
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  10,000+ decision-makers searched per week
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  CRM enrichment & deduplication
                </li>
              </ul>
            </div>

            {/* Feature 2: Multi-channel Outreach */}
            <div className="gradient-border p-6 sm:p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-brand-500/10 mb-5 flex items-center justify-center overflow-hidden">
                <img src="/images/feature-outreach.jpg" alt="" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
              </div>
              <h3 className="text-xl font-bold mb-3">Multi-Channel Outreach</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Reach prospects where they are. AI agents orchestrate personalized sequences across
                email, LinkedIn, and SMS — with the right message on the right channel at the right time.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Email + LinkedIn + SMS sequences
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  AI-personalized messaging
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  A/B testing & optimization
                </li>
              </ul>
            </div>

            {/* Feature 3: Smart Follow-ups */}
            <div className="gradient-border p-6 sm:p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-brand-500/10 mb-5 flex items-center justify-center overflow-hidden">
                <img src="/images/feature-followups.jpg" alt="" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
              </div>
              <h3 className="text-xl font-bold mb-3">Smart Follow-Ups</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                Never drop a lead again. AI agents automatically follow up at optimal intervals,
                re-engage cold prospects, and adjust messaging based on engagement signals.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Intelligent timing optimization
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Reply detection & context switching
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Re-engagement campaigns for cold leads
                </li>
              </ul>
            </div>

            {/* Feature 4: Meeting Booking */}
            <div className="gradient-border p-6 sm:p-8 group hover:-translate-y-1 transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-brand-500/10 mb-5 flex items-center justify-center overflow-hidden">
                <img src="/images/feature-booking.jpg" alt="" className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
              </div>
              <h3 className="text-xl font-bold mb-3">Automated Booking</h3>
              <p className="text-gray-400 leading-relaxed mb-4">
                AI agents handle the entire scheduling workflow — propose times, send calendar invites,
                send reminders, and sync with your CRM. Prospects book in minutes, not days.
              </p>
              <ul className="space-y-2 text-sm text-gray-500">
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Calendar sync (Calendly, HubSpot, etc.)
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Automated reminders & confirmations
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  CRM integration & pipeline tracking
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* Stats / Metrics Section */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-500/5 via-accent-500/5 to-brand-500/5" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gradient">10x</p>
              <p className="text-gray-500 text-sm mt-1">Cost Savings</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gradient">24/7</p>
              <p className="text-gray-500 text-sm mt-1">Always On</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gradient">3x</p>
              <p className="text-gray-500 text-sm mt-1">More Meetings</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-bold text-gradient">5min</p>
              <p className="text-gray-500 text-sm mt-1">Setup Time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="relative py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              One agent replaces an entire SDR team. Scale up or down anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {/* Starter */}
            <div className="relative bg-dark-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300">
              <h3 className="text-lg font-semibold mb-2">Starter</h3>
              <p className="text-gray-500 text-sm mb-6">For teams testing the waters</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">$2k</span>
                <span className="text-gray-500 text-sm">/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['1 AI Sales Agent', '2 channels (Email + LinkedIn)', '500 prospects/mo', 'Basic reporting dashboard', 'Email support'].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-400">
                    <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-600 mb-5">+ $1.5k one-time setup</p>
              <button onClick={() => scrollTo('cta')} className="w-full py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors text-sm">
                Get Started
              </button>
            </div>

            {/* Growth — Featured */}
            <div className="relative rounded-2xl p-8 bg-gradient-to-b from-dark-800 to-dark-800/50 border-2 border-brand-500/40 glow-blue scale-105">
              {/* Popular badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-brand-500 to-accent-500 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                Most Popular
              </div>
              <h3 className="text-lg font-semibold mb-2">Growth</h3>
              <p className="text-gray-500 text-sm mb-6">For scaling teams</p>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gradient">$3.5k</span>
                <span className="text-gray-500 text-sm">/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['2 AI Sales Agents', 'All 3 channels (Email, LinkedIn, SMS)', '2,000 prospects/mo', 'Advanced analytics & insights', 'Priority support + onboarding', 'CRM integration', 'Custom sequence builder'].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-400">
                    <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-600 mb-5">+ $2k one-time setup</p>
              <button onClick={() => scrollTo('cta')} className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 text-white font-medium hover:from-brand-600 hover:to-accent-600 transition-all text-sm">
                Get Started
              </button>
            </div>

            {/* Enterprise */}
            <div className="relative bg-dark-800/50 backdrop-blur-sm rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-all duration-300">
              <h3 className="text-lg font-semibold mb-2">Enterprise</h3>
              <p className="text-gray-500 text-sm mb-6">For revenue teams</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">$5k</span>
                <span className="text-gray-500 text-sm">/mo</span>
              </div>
              <ul className="space-y-3 mb-8">
                {['5+ AI Sales Agents', 'All channels + custom integrations', 'Unlimited prospects/mo', 'Dedicated account manager', 'Custom AI training', 'API access & webhooks', 'SLA guarantee', 'Performance bonus pricing'].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-400">
                    <svg className="w-4 h-4 mt-0.5 text-brand-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-600 mb-5">+ $3k one-time setup</p>
              <button onClick={() => scrollTo('cta')} className="w-full py-3 rounded-xl border border-white/10 text-white font-medium hover:bg-white/5 transition-colors text-sm">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section — Book a Demo */}
      <section id="cta" className="relative py-24 sm:py-32">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/10 blur-[150px]" />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="gradient-border p-10 sm:p-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Ready to 10x Your Pipeline?
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Book a 15-minute demo and see how CashFlow Agents can transform your outbound sales.
              No commitment. No pressure.
            </p>

            {/* Calendly-style CTA */}
            <div className="flex flex-col items-center gap-6">
              <a
                href="https://calendly.com/cashflowagents/demo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-brand-500 to-accent-500 hover:from-brand-600 hover:to-accent-600 text-white px-10 py-4 rounded-xl font-semibold text-lg transition-all duration-200 glow-accent"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Book a Demo
              </a>
              <p className="text-gray-600 text-sm">
                No credit card required · Free onboarding · Cancel anytime
              </p>
            </div>

            {/* Alternative contact form link */}
            <div className="mt-8 pt-8 border-t border-white/5">
              <p className="text-gray-500 text-sm mb-3">Prefer email?</p>
              <a href="mailto:hello@cashflowagents.ai" className="text-brand-400 hover:text-brand-300 transition-colors font-medium">
                hello@cashflowagents.ai
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center text-white font-bold text-xs">
                CF
              </div>
              <span className="text-sm font-semibold">
                CashFlow <span className="text-brand-500">Agents</span>
              </span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <a href="#" className="hover:text-gray-300 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-300 transition-colors">Terms</a>
              <a href="mailto:hello@cashflowagents.ai" className="hover:text-gray-300 transition-colors">Contact</a>
            </div>
            <p className="text-sm text-gray-600">
              &copy; {new Date().getFullYear()} CashFlow Agents. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App