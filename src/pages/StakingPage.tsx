import React from 'react';
import StakingWidget from '../components/staking/StakingWidget';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Coins, TrendingUp, Shield, Clock } from 'lucide-react';

const StakingPage: React.FC = () => {
  const stakingHistory = [
    { id: 1, amount: '1000 PUMP', date: '2024-01-15', status: 'Active', rewards: '50 PUMP' },
    { id: 2, amount: '500 PUMP', date: '2024-01-10', status: 'Active', rewards: '25 PUMP' },
    { id: 3, amount: '250 PUMP', date: '2024-01-05', status: 'Unstaked', rewards: '12.5 PUMP' },
  ];

  return (
    <div className="container py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-display font-bold text-text-primary">Stake PUMP Tokens</h1>
        <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
          Secure guaranteed presale access and unlock exclusive benefits by staking your PUMP tokens
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Staking Widget */}
        <div className="lg:col-span-2">
          <StakingWidget variant="detailed" />
        </div>

        {/* Staking Stats */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-h2 font-semibold text-text-primary mb-4">Your Staking Stats</h3>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-text-secondary">Total Staked</span>
                <span className="font-semibold text-text-primary">1,500 PUMP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Current Tier</span>
                <span className="font-semibold text-accent-500">Gold</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Rewards Earned</span>
                <span className="font-semibold text-secondary-500">87.5 PUMP</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Guaranteed Presales</span>
                <span className="font-semibold text-primary-500">5 Active</span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-h2 font-semibold text-text-primary mb-4">Benefits Overview</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-primary-500" />
                <span className="text-body text-text-secondary">Guaranteed allocations</span>
              </div>
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-5 w-5 text-accent-500" />
                <span className="text-body text-text-secondary">20% presale discounts</span>
              </div>
              <div className="flex items-center space-x-3">
                <Coins className="h-5 w-5 text-secondary-500" />
                <span className="text-body text-text-secondary">Staking rewards</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-primary-500" />
                <span className="text-body text-text-secondary">Early access notifications</span>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Staking History */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-h2 font-semibold text-text-primary">Staking History</h3>
          <Button variant="outline" size="sm">Export History</Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-caption font-medium text-text-secondary">Amount</th>
                <th className="text-left py-3 px-4 text-caption font-medium text-text-secondary">Date</th>
                <th className="text-left py-3 px-4 text-caption font-medium text-text-secondary">Status</th>
                <th className="text-left py-3 px-4 text-caption font-medium text-text-secondary">Rewards</th>
                <th className="text-left py-3 px-4 text-caption font-medium text-text-secondary">Action</th>
              </tr>
            </thead>
            <tbody>
              {stakingHistory.map((record) => (
                <tr key={record.id} className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium text-text-primary">{record.amount}</td>
                  <td className="py-3 px-4 text-text-secondary">{record.date}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-caption font-medium ${
                      record.status === 'Active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-secondary-500 font-medium">{record.rewards}</td>
                  <td className="py-3 px-4">
                    {record.status === 'Active' ? (
                      <Button variant="outline" size="sm">Unstake</Button>
                    ) : (
                      <span className="text-caption text-text-secondary">Completed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default StakingPage;