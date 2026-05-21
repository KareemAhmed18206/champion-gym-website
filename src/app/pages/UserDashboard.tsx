import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  Pause, 
  Play, 
  TrendingUp,
  Award,
  Activity,
  Users
} from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { differenceInDays } from 'date-fns';

export function UserDashboard() {
  const { user, subscription, updateSubscription } = useAuth();
  const navigate = useNavigate();
  const [daysRemaining, setDaysRemaining] = useState(0);
  const [totalDays, setTotalDays] = useState(0);

  useEffect(() => {
    if (!user || user.role !== 'member') {
      navigate('/login');
      return;
    }

    if (subscription) {
      const now = new Date();
      const end = new Date(subscription.endDate);
      const start = new Date(subscription.startDate);
      
      const remaining = differenceInDays(end, now);
      const total = differenceInDays(end, start);
      
      setDaysRemaining(Math.max(0, remaining));
      setTotalDays(total);
    }
  }, [user, subscription, navigate]);

  const handlePause = () => {
    if (!subscription) return;

    if (subscription.status === 'paused') {
      toast.error('Subscription is already paused');
      return;
    }

    if (subscription.pausedDays >= 7) {
      toast.error('You have used all 7 pause days for this month');
      return;
    }

    const updatedSubscription = {
      ...subscription,
      status: 'paused' as const,
      pauseStartDate: new Date().toISOString(),
    };

    updateSubscription(updatedSubscription);
    toast.success('Subscription paused successfully');
  };

  const handleResume = () => {
    if (!subscription || subscription.status !== 'paused') return;

    const pauseStart = new Date(subscription.pauseStartDate || new Date());
    const now = new Date();
    const daysPaused = differenceInDays(now, pauseStart);

    const updatedSubscription = {
      ...subscription,
      status: 'active' as const,
      pausedDays: Math.min(7, subscription.pausedDays + daysPaused),
      pauseStartDate: undefined,
      endDate: new Date(new Date(subscription.endDate).getTime() + daysPaused * 24 * 60 * 60 * 1000).toISOString(),
    };

    updateSubscription(updatedSubscription);
    toast.success(`Subscription resumed. ${daysPaused} pause days used.`);
  };

  if (!user || !subscription) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <Card className="bg-gray-900 p-8 text-center">
          <p className="text-xl mb-4">No active subscription found</p>
          <Button
            onClick={() => navigate('/pricing')}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black"
          >
            View Plans
          </Button>
        </Card>
      </div>
    );
  }

  const progressPercentage = totalDays > 0 ? ((totalDays - daysRemaining) / totalDays) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Welcome back, {user.name}!
          </h1>
          <p className="text-gray-400 text-lg">Track your membership and fitness journey</p>
        </motion.div>

        {/* Status Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-400/50 p-6">
              <div className="flex items-center justify-between mb-2">
                <Award className="w-8 h-8 text-yellow-400" />
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  subscription.status === 'active' 
                    ? 'bg-green-500/20 text-green-400'
                    : subscription.status === 'paused'
                    ? 'bg-yellow-500/20 text-yellow-400'
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {subscription.status.toUpperCase()}
                </span>
              </div>
              <h3 className="text-2xl font-bold mb-1 capitalize">{subscription.plan.replace('-', ' ')}</h3>
              <p className="text-gray-400">Current Plan</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-400/50 p-6">
              <Calendar className="w-8 h-8 text-blue-400 mb-2" />
              <h3 className="text-3xl font-bold mb-1">{daysRemaining}</h3>
              <p className="text-gray-400">Days Remaining</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-400/50 p-6">
              <Clock className="w-8 h-8 text-green-400 mb-2" />
              <h3 className="text-3xl font-bold mb-1">{7 - subscription.pausedDays}</h3>
              <p className="text-gray-400">Pause Days Left</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-400/50 p-6">
              <TrendingUp className="w-8 h-8 text-purple-400 mb-2" />
              <h3 className="text-3xl font-bold mb-1">{subscription.price}</h3>
              <p className="text-gray-400">EGP / Period</p>
            </Card>
          </motion.div>
        </div>

        {/* Subscription Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-400/20 p-8">
            <h2 className="text-2xl font-bold mb-4 text-yellow-400">Subscription Timeline</h2>
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">
                  Started: {new Date(subscription.startDate).toLocaleDateString()}
                </span>
                <span className="text-gray-400">
                  Ends: {new Date(subscription.endDate).toLocaleDateString()}
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              <div className="text-center mt-2 text-sm text-gray-400">
                {progressPercentage.toFixed(0)}% of subscription period completed
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Pause/Resume Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-yellow-400/20 p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {subscription.status === 'paused' ? 'Subscription Paused' : 'Pause Membership'}
                </h2>
                <p className="text-gray-400 mb-2">
                  {subscription.status === 'paused'
                    ? 'Your subscription is currently paused. Click resume to continue.'
                    : `You can pause your membership for up to 7 days per month in case of emergency.`}
                </p>
                <p className="text-sm text-gray-500">
                  Pause days used this month: {subscription.pausedDays} / 7
                </p>
              </div>
              
              <div className="flex gap-4">
                {subscription.status === 'paused' ? (
                  <Button
                    onClick={handleResume}
                    className="bg-gradient-to-r from-green-400 to-emerald-500 text-black hover:shadow-lg hover:shadow-green-400/50"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Resume Subscription
                  </Button>
                ) : (
                  <Button
                    onClick={handlePause}
                    disabled={subscription.pausedDays >= 7}
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black hover:shadow-lg hover:shadow-yellow-400/50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Pause className="w-4 h-4 mr-2" />
                    Pause Subscription
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 p-6">
              <Activity className="w-8 h-8 text-yellow-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Member Since</h3>
              <p className="text-2xl text-yellow-400">
                {new Date(subscription.startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 p-6">
              <Users className="w-8 h-8 text-blue-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Guest Passes</h3>
              <p className="text-2xl text-blue-400">
                {subscription.plan === 'annual' ? 'Unlimited' : 
                 subscription.plan === 'semi-annual' ? '5 passes' :
                 subscription.plan === 'quarterly' ? '2 passes' : 'Contact admin'}
              </p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
          >
            <Card className="bg-gradient-to-br from-gray-800 to-gray-900 border-gray-700 p-6">
              <Award className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="text-xl font-bold mb-2">Membership Tier</h3>
              <p className="text-2xl text-purple-400 capitalize">
                {subscription.plan === 'annual' ? 'VIP' :
                 subscription.plan === 'semi-annual' ? 'Premium' :
                 subscription.plan === 'quarterly' ? 'Gold' : 'Standard'}
              </p>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
