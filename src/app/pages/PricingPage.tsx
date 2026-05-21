import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Star, Zap } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import type { Subscription } from '../contexts/AuthContext';

export function PricingPage() {
  const { user, updateSubscription } = useAuth();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: 500,
      duration: '1 month',
      popular: false,
      features: [
        'Access to all equipment',
        'Sauna & Spa access',
        'Massage services',
        'Jacuzzi access',
        '7 pause days per month',
        'Personal locker',
      ],
    },
    {
      id: 'two-month',
      name: 'Two Months',
      price: 900,
      duration: '2 months',
      popular: false,
      savings: '10% savings',
      features: [
        'All Monthly features',
        'Priority equipment access',
        '10% discount',
        'Free gym bag',
        'Nutrition consultation',
        'Progress tracking',
      ],
    },
    {
      id: 'quarterly',
      name: 'Quarterly',
      price: 1300,
      duration: '3 months',
      popular: true,
      savings: '15% savings',
      features: [
        'All Two-Month features',
        'Personal trainer session (1x)',
        '15% discount',
        'Free Champion Gym t-shirt',
        'Guest passes (2x)',
        'Meal planning guide',
      ],
    },
    {
      id: 'semi-annual',
      name: 'Semi-Annual',
      price: 2400,
      duration: '6 months',
      popular: false,
      savings: '20% savings',
      features: [
        'All Quarterly features',
        'Personal trainer sessions (4x)',
        '20% discount',
        'Premium locker',
        'Guest passes (5x)',
        'Body composition analysis',
      ],
    },
    {
      id: 'annual',
      name: 'Annual',
      price: 4200,
      duration: '12 months',
      popular: false,
      savings: '30% savings',
      features: [
        'All Semi-Annual features',
        'Personal trainer sessions (12x)',
        '30% discount',
        'VIP member status',
        'Unlimited guest passes',
        'Free merchandise package',
        'Priority spa bookings',
      ],
    },
  ];

  const handleSubscribe = (plan: typeof plans[0]) => {
    if (!user) {
      toast.error('Please sign in to subscribe');
      navigate('/login');
      return;
    }

    const durationDays = {
      monthly: 30,
      'two-month': 60,
      quarterly: 90,
      'semi-annual': 180,
      annual: 365,
    }[plan.id as keyof typeof durationDays];

    const newSubscription: Subscription = {
      id: 'sub-' + Date.now(),
      userId: user.id,
      plan: plan.id as Subscription['plan'],
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000).toISOString(),
      status: 'active',
      pausedDays: 0,
      price: plan.price,
    };

    updateSubscription(newSubscription);
    toast.success(`Successfully subscribed to ${plan.name} plan!`);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Membership Plans
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your fitness journey. All plans include full access to our premium facilities.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </div>
                </div>
              )}
              
              <Card
                className={`h-full p-6 ${
                  plan.popular
                    ? 'bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-400/50 border-2'
                    : 'bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700'
                } hover:border-yellow-400/50 transition-all cursor-pointer`}
                onClick={() => setSelectedPlan(plan.id)}
              >
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="mb-2">
                    <span className="text-4xl font-bold text-yellow-400">
                      {plan.price}
                    </span>
                    <span className="text-gray-400"> EGP</span>
                  </div>
                  <p className="text-gray-400">{plan.duration}</p>
                  {plan.savings && (
                    <div className="mt-2">
                      <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                        {plan.savings}
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className={`w-full ${
                    plan.popular
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:shadow-lg hover:shadow-yellow-400/50'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                  onClick={() => handleSubscribe(plan)}
                >
                  {plan.popular ? (
                    <>
                      <Zap className="w-4 h-4 mr-2" />
                      Subscribe Now
                    </>
                  ) : (
                    'Choose Plan'
                  )}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-400/20 p-8">
            <h3 className="text-2xl font-bold mb-4 text-yellow-400">What's Included in All Plans</h3>
            <div className="grid md:grid-cols-2 gap-4 text-gray-300">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>3 machines per exercise - no waiting</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Sauna, spa, and jacuzzi access</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Professional massage services</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Up to 7 pause days per month</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>State-of-the-art equipment</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <span>Climate-controlled facility</span>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
