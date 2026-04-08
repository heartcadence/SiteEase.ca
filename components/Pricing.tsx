import React, { useCallback } from 'react';
import { Check, Info } from 'lucide-react';
import { Button } from './Button';

const GROWTH_FEATURES = [
  'Zero down website — you own your site from day one',
  'Secure cloud hosting on Canadian servers',
  'Daily backups and 24/7 security monitoring',
  'Domain management and renewals handled',
  '30 mins of monthly updates on your schedule',
];

const ACCELERATE_FEATURES = [
  'Bring in new customers every month — we run your lead generation',
  'Social media content strategy and posting',
  'AI agents that handle your sales calls and follow-ups',
  'On-demand custom support — whatever you need',
];

export const Pricing: React.FC = () => {
  const handlePlanSelect = useCallback((_planName: string) => {
    if (typeof window !== 'undefined' && (window as any).trackSubscriptionLead) {
      (window as any).trackSubscriptionLead();
    }

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <section id="pricing" className="py-24 bg-slate-50" aria-labelledby="pricing-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 id="pricing-heading" className="text-3xl font-bold text-slate-900 sm:text-4xl mb-4">
            Simple pricing. Real growth.
          </h2>
          <p className="text-lg text-slate-600">
            Pick the plan that fits where you are. Stack them both and get everything. No setup fees. No surprises.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-stretch">
          {/* Growth Plan */}
          <div className="relative rounded-2xl p-8 border border-slate-200 shadow-sm bg-white flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900">Growth</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-5xl font-bold tracking-tight text-slate-900">$99</span>
                <span className="ml-1 text-xl font-semibold text-slate-500">/mo</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {GROWTH_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start">
                  <Check className="h-5 w-5 text-slate-400 shrink-0 mr-3 mt-0.5" />
                  <span className="text-sm text-slate-600">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              variant="secondary"
              fullWidth
              className="mt-auto"
              onClick={() => handlePlanSelect('Growth')}
            >
              Start launching
            </Button>
          </div>

          {/* Accelerate Plan */}
          <div className="relative rounded-2xl p-8 border-2 border-blue-600 shadow-xl bg-white flex flex-col h-full scale-100 md:scale-105 z-10">
            <div className="absolute -top-4 right-8 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
              Most Popular
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900">Accelerate</h3>
              <div className="mt-4 flex items-baseline">
                <span className="text-3xl font-bold tracking-tight text-slate-900">Custom pricing</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {ACCELERATE_FEATURES.map((feature) => (
                <li key={feature} className="flex items-start">
                  <Check className="h-5 w-5 text-blue-600 shrink-0 mr-3 mt-0.5" />
                  <span className="text-sm text-slate-600 font-medium">{feature}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto">
              <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 mb-3 uppercase tracking-widest font-bold">
                <Info className="w-3 h-3" /> Zero setup fees
              </div>
              <Button
                variant="accent"
                fullWidth
                className="py-4 text-lg"
                onClick={() => handlePlanSelect('Accelerate')}
              >
                Get a quote
              </Button>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-slate-500 mt-12 max-w-xl mx-auto">
          Stack both plans and get a full-service growth partner. Everything you need to grow your business is here.
        </p>
      </div>
    </section>
  );
};
