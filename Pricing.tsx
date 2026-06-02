import React, { useState } from 'react';

export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('sandbox');

  const plans = [
    { 
      id: 'sandbox', 
      name: 'Sandbox', 
      priceMonthly: 0, 
      features: ['Basic AI review', 'Community support'] 
    },
    { 
      id: 'startup', 
      name: 'Startup', 
      priceMonthly: 99, 
      features: ['Unlimited PRs', 'Slack integration', 'Sonnet 3.5'] 
    },
    { 
      id: 'business', 
      name: 'Business', 
      priceMonthly: 299, 
      features: ['Priority queue', 'Custom rules', 'Jira integration'] 
    },
    { 
      id: 'scale', 
      name: 'Scale', 
      priceMonthly: 499, 
      features: ['Dedicated account manager', 'SSO', 'On-premise agents'] 
    }
  ];

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
  };

  const calculatePrice = (monthlyPrice: number) => {
    if (monthlyPrice === 0) return 0;
    // Если выбрана годовая оплата, даем скидку 20%
    return isAnnual ? Math.floor(monthlyPrice * 0.8) : monthlyPrice;
  };

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="flex justify-center items-center gap-4 mb-8">
        <span className={!isAnnual ? "font-bold" : ""}>Monthly</span>
        <button 
          onClick={() => setIsAnnual(!isAnnual)}
          className={`w-12 h-6 rounded-full p-1 transition-colors ${isAnnual ? 'bg-indigo-600' : 'bg-slate-300'}`}
          data-testid="billing-toggle"
        >
          <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isAnnual ? 'translate-x-6' : ''}`} />
        </button>
        <span className={isAnnual ? "font-bold" : ""}>Annually (20% off)</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {plans.map((plan) => (
          <div 
            key={plan.id} 
            className={`border rounded-xl p-6 cursor-pointer transition-all ${selectedPlan === plan.id ? 'border-indigo-600 ring-2 ring-indigo-600' : 'border-slate-200 hover:border-indigo-300'}`}
            onClick={() => handlePlanSelect(plan.id)}
            data-testid={`plan-${plan.id}`}
          >
            <h3 className="text-lg font-bold mb-2">{plan.name}</h3>
            <div className="text-3xl font-black mb-4">
              ${calculatePrice(plan.priceMonthly)}
              <span className="text-sm font-normal text-slate-500">/mo</span>
            </div>
            <ul className="space-y-2">
              {plan.features.map((feature, i) => (
                <li key={i} className="text-sm text-slate-600">✓ {feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <button className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-indigo-700 transition-colors">
          Subscribe to {plans.find(p => p.id === selectedPlan)?.name}
        </button>
      </div>
    </div>
  );
}
