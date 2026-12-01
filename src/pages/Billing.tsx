import React, { useState } from 'react';
import { Check, ShieldCheck, Zap, ArrowRight, RefreshCw, Crown, Briefcase, Sparkles, Building2, UserCheck } from 'lucide-react';
import { useAuth } from '../App';
import { toast } from 'sonner';

export default function VyntaBilling() {
  const { user, profile } = useAuth();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handlePaystackCheckout = async (planId: string) => {
    if (!user) {
      toast.error('Please sign in to upgrade your subscription.');
      return;
    }

    setLoadingPlan(planId);
    try {
      const token = await user.getIdToken();
      const res = await fetch('https://accounts.kontyra.name.ng/api/v1/billing/paystack/initialize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          planId,
          period: billingCycle,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to initialize payment.');
      }

      if (data.authorizationUrl) {
        window.location.href = data.authorizationUrl;
      } else {
        toast.success(`Plan upgraded successfully!`);
        setTimeout(() => window.location.reload(), 1500);
      }
    } catch (err: any) {
      toast.error(err.message || 'Payment initiation failed.');
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-200">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Briefcase className="w-3.5 h-3.5" />
              <span>VyntaJobs Membership & Hiring Plans</span>
            </div>
            <h1 className="text-3xl font-black tracking-tight">Marketplace Billing & Plans</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
              Unlock unlimited proposals, verified talent trust badges, and high-visibility recruiter postings on Paystack.
            </p>
          </div>

          <div className="flex items-center gap-2 p-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm self-start md:self-auto">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                billingCycle === 'monthly'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>Annual</span>
              <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                Save 17%
              </span>
            </button>
          </div>
        </div>

        {/* Section 1: Freelancer Talent Plans */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xl font-bold tracking-tight">For Freelancers & Talent</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Free Talent */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="text-lg font-bold mb-1">Talent Community</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 min-h-[36px]">
                  Standard access to browse jobs and send monthly client proposals.
                </p>

                <div className="my-6">
                  <div className="text-3xl font-extrabold">₦0</div>
                  <div className="text-xs text-slate-400 mt-1">Free forever</div>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span><strong>10</strong> Proposal bids / month</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Vynta Secure Escrow protection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Standard portfolio profile</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  disabled
                  className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-400 cursor-default"
                >
                  Current Free Tier
                </button>
              </div>
            </div>

            {/* Talent Pro */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border-2 border-indigo-500/50 shadow-xl shadow-indigo-500/5 relative flex flex-col justify-between">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-black uppercase tracking-wider shadow-md">
                Recommended for Freelancers
              </div>

              <div>
                <h3 className="text-lg font-bold mb-1">Talent Pro (Verified)</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 min-h-[36px]">
                  Stand out with verified credibility and win more client contracts.
                </p>

                <div className="my-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400">
                      {billingCycle === 'annual' ? '₦35,000' : '₦3,500'}
                    </span>
                    <span className="text-xs text-slate-500">/{billingCycle === 'annual' ? 'year' : 'month'}</span>
                  </div>
                  <div className="text-xs text-indigo-500 mt-1">Unlimited Bids • Blue Verified Badge</div>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span><strong>Unlimited</strong> Proposal bids & contracts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span><strong>Blue Verified Talent Badge</strong> on profile & bids</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>Priority top placement on client applicant boards</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span>AI Cover Letter & Proposal Optimizer</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handlePaystackCheckout('vynta_talent_pro')}
                  disabled={loadingPlan === 'vynta_talent_pro'}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md shadow-indigo-600/20 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {loadingPlan === 'vynta_talent_pro' ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Connecting to Paystack...</span>
                    </>
                  ) : (
                    <>
                      <span>Upgrade to Talent Pro</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Recruiter & Employer Plans */}
        <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Building2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-xl font-bold tracking-tight">For Employers & Recruiters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Recruiter Pro */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="text-lg font-bold mb-1">Recruiter Pro</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 min-h-[36px]">
                  For growing startups hiring verified freelance and full-time talent.
                </p>

                <div className="my-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold">
                      {billingCycle === 'annual' ? '₦250,000' : '₦25,000'}
                    </span>
                    <span className="text-xs text-slate-500">/{billingCycle === 'annual' ? 'year' : 'month'}</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">5 Active Featured Jobs • AI Screening</div>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span><strong>5 Active Featured Job Listings</strong> / month</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Direct candidate messaging without waiting for bids</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>AI Applicant Ranking & Skill Match Score</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handlePaystackCheckout('vynta_recruiter')}
                  disabled={loadingPlan === 'vynta_recruiter'}
                  className="w-full py-3.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {loadingPlan === 'vynta_recruiter' ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Recruiter Pro</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Company Unlimited */}
            <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm">
              <div>
                <h3 className="text-lg font-bold mb-1">Company Unlimited</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 min-h-[36px]">
                  Enterprise hiring suite with dedicated talent matching and spotlight branding.
                </p>

                <div className="my-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-extrabold">
                      {billingCycle === 'annual' ? '₦700,000' : '₦70,000'}
                    </span>
                    <span className="text-xs text-slate-500">/{billingCycle === 'annual' ? 'year' : 'month'}</span>
                  </div>
                  <div className="text-xs text-indigo-500 mt-1">Unlimited Jobs • Dedicated Talent Partner</div>
                </div>

                <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span><strong>Unlimited</strong> Active Job Postings</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>Featured Company Spotlight & custom profile page</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span>Dedicated Kontyra Talent Recruiter Liaison</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => handlePaystackCheckout('vynta_company')}
                  disabled={loadingPlan === 'vynta_company'}
                  className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all shadow-md shadow-indigo-600/20 active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  {loadingPlan === 'vynta_company' ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Company Unlimited</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
