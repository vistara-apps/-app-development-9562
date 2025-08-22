import React, { useState } from 'react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { usePaymentContext } from '../../hooks/usePaymentContext';
import { Coins, TrendingUp, Shield } from 'lucide-react';

interface StakingWidgetProps {
  variant?: 'compact' | 'detailed';
}

const StakingWidget: React.FC<StakingWidgetProps> = ({ variant = 'detailed' }) => {
  const [stakeAmount, setStakeAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const { createSession } = usePaymentContext();

  const handleStake = async () => {
    if (!stakeAmount) return;
    
    setLoading(true);
    try {
      await createSession();
      // Handle successful staking
      setStakeAmount('');
    } catch (error) {
      console.error('Staking failed:', error);
    }
    setLoading(false);
  };

  if (variant === 'compact') {
    return (
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Coins className="h-5 w-5 text-primary-500" />
            <span className="text-body font-medium">Stake PUMP</span>
          </div>
          <Button size="sm">Stake</Button>
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div className="text-center">
          <Coins className="h-12 w-12 text-primary-500 mx-auto mb-4" />
          <h3 className="text-h2 font-semibold text-text-primary">Stake PUMP Tokens</h3>
          <p className="text-body text-text-secondary">
            Secure guaranteed presale allocation and unlock exclusive discounts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-primary-50 rounded-lg">
            <Shield className="h-8 w-8 text-primary-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text-primary">Guaranteed Access</h4>
            <p className="text-caption text-text-secondary">No more lottery systems</p>
          </div>
          <div className="text-center p-4 bg-accent-50 rounded-lg">
            <TrendingUp className="h-8 w-8 text-accent-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text-primary">Exclusive Discounts</h4>
            <p className="text-caption text-text-secondary">Up to 20% off presale prices</p>
          </div>
          <div className="text-center p-4 bg-secondary-50 rounded-lg">
            <Coins className="h-8 w-8 text-secondary-500 mx-auto mb-2" />
            <h4 className="font-semibold text-text-primary">Tier Benefits</h4>
            <p className="text-caption text-text-secondary">Higher stakes, better rewards</p>
          </div>
        </div>

        <div className="space-y-4">
          <Input
            label="PUMP Amount to Stake"
            type="number"
            placeholder="0.00"
            value={stakeAmount}
            onChange={(e) => setStakeAmount(e.target.value)}
          />
          
          <div className="flex items-center justify-between text-caption text-text-secondary">
            <span>Current Balance: 1,250 PUMP</span>
            <span>Minimum Stake: 100 PUMP</span>
          </div>

          <Button
            onClick={handleStake}
            disabled={loading || !stakeAmount}
            className="w-full"
            size="lg"
          >
            {loading ? 'Processing...' : 'Stake PUMP Tokens'}
          </Button>
        </div>

        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-semibold text-text-primary mb-2">Staking Tiers</h4>
          <div className="space-y-2 text-caption">
            <div className="flex justify-between">
              <span>Bronze (100-499 PUMP)</span>
              <span className="text-accent-500">5% discount</span>
            </div>
            <div className="flex justify-between">
              <span>Silver (500-999 PUMP)</span>
              <span className="text-accent-500">10% discount</span>
            </div>
            <div className="flex justify-between">
              <span>Gold (1000+ PUMP)</span>
              <span className="text-accent-500">20% discount</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default StakingWidget;