import React from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import StakingWidget from '../components/staking/StakingWidget';
import PresaleListItem from '../components/presales/PresaleListItem';
import TransactionStatusIndicator from '../components/automation/TransactionStatusIndicator';
import { TrendingUp, Coins, Shield, Zap } from 'lucide-react';

const DashboardPage: React.FC = () => {
  const recentPresales = [
    {
      id: '1',
      tokenName: 'DeFiMax Protocol',
      tokenSymbol: 'DMAX',
      raiseAmount: '$2.5M',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-02-15'),
      allocationLimit: '$10,000',
      discountTier: 15,
      status: 'active' as const,
    },
  ];

  const recentTransactions = [
    { id: 1, type: 'Stake', amount: '1000 PUMP', status: 'success', date: '2024-01-20' },
    { id: 2, type: 'Presale Participation', amount: '$5,000', status: 'pending', date: '2024-01-19' },
    { id: 3, type: 'Reward Claim', amount: '50 PUMP', status: 'success', date: '2024-01-18' },
  ];

  return (
    <div className="container py-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display font-bold text-text-primary">Dashboard</h1>
          <p className="text-body text-text-secondary">
            Welcome back! Here's your investment overview.
          </p>
        </div>
        <Button>View All Activity</Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption text-text-secondary">Total Staked</p>
              <p className="text-h1 font-bold text-primary-500">1,500 PUMP</p>
            </div>
            <Coins className="h-8 w-8 text-primary-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption text-text-secondary">Portfolio Value</p>
              <p className="text-h1 font-bold text-accent-500">$45,750</p>
            </div>
            <TrendingUp className="h-8 w-8 text-accent-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption text-text-secondary">Active Presales</p>
              <p className="text-h1 font-bold text-secondary-500">5</p>
            </div>
            <Shield className="h-8 w-8 text-secondary-500" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-caption text-text-secondary">Automations</p>
              <p className="text-h1 font-bold text-primary-500">8</p>
            </div>
            <Zap className="h-8 w-8 text-primary-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Staking */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h2 className="text-h2 font-semibold text-text-primary mb-6">Quick Stake</h2>
            <StakingWidget variant="compact" />
          </div>

          {/* Recent Presales */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-h2 font-semibold text-text-primary">Active Presales</h2>
              <Button variant="outline" size="sm">View All</Button>
            </div>
            <div className="space-y-4">
              {recentPresales.map((presale) => (
                <PresaleListItem key={presale.id} presale={presale} />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account Summary */}
          <Card className="p-6">
            <h3 className="text-h2 font-semibold text-text-primary mb-4">Account Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-secondary">Current Tier</span>
                <span className="font-semibold text-accent-500">Gold</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Discount Rate</span>
                <span className="font-semibold text-text-primary">20%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Rewards Earned</span>
                <span className="font-semibold text-secondary-500">87.5 PUMP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Presales Joined</span>
                <span className="font-semibold text-text-primary">12</span>
              </div>
            </div>
          </Card>

          {/* Recent Activity */}
          <Card className="p-6">
            <h3 className="text-h2 font-semibold text-text-primary mb-4">Recent Activity</h3>
            <div className="space-y-4">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-text-primary">{tx.type}</p>
                      <p className="text-caption text-text-secondary">{tx.date}</p>
                    </div>
                    <p className="font-semibold text-text-primary">{tx.amount}</p>
                  </div>
                  <TransactionStatusIndicator variant={tx.status as any} />
                </div>
              ))}
            </div>
            <Button variant="outline" size="sm" className="w-full mt-4">
              View All Transactions
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;