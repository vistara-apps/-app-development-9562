import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import StakingWidget from '../components/staking/StakingWidget';
import { Shield, TrendingUp, Zap, ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="container py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-display font-bold text-text-primary">
            Secure Your Presale Edge and
            <span className="text-primary-500"> Automate Your Investments</span>
          </h1>
          <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
            Gain guaranteed access to token presales, unlock exclusive discounts, and automate your crypto investment strategy with PUMP token staking.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/staking">
              <Button size="lg" className="w-full sm:w-auto">
                Start Staking PUMP
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/presales">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Browse Presales
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container">
        <div className="text-center mb-16">
          <h2 className="text-h1 font-semibold text-text-primary mb-4">
            Why Choose PumpPorter?
          </h2>
          <p className="text-body text-text-secondary max-w-2xl mx-auto">
            Eliminate the uncertainty of presale participation and maximize your investment potential
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="p-8 text-center">
            <Shield className="h-12 w-12 text-primary-500 mx-auto mb-6" />
            <h3 className="text-h2 font-semibold text-text-primary mb-4">
              Guaranteed Allocation
            </h3>
            <p className="text-body text-text-secondary">
              Stake PUMP tokens to secure your spot in presales. No more lottery systems or missing out on profitable opportunities.
            </p>
          </Card>

          <Card className="p-8 text-center">
            <TrendingUp className="h-12 w-12 text-accent-500 mx-auto mb-6" />
            <h3 className="text-h2 font-semibold text-text-primary mb-4">
              Exclusive Discounts
            </h3>
            <p className="text-body text-text-secondary">
              Unlock up to 20% discounts on presale prices based on your PUMP staking tier. Maximize your potential returns.
            </p>
          </Card>

          <Card className="p-8 text-center">
            <Zap className="h-12 w-12 text-secondary-500 mx-auto mb-6" />
            <h3 className="text-h2 font-semibold text-text-primary mb-4">
              Automated Deployment
            </h3>
            <p className="text-body text-text-secondary">
              Set up smart contracts to automatically deploy funds into new tokens based on your investment criteria.
            </p>
          </Card>
        </div>
      </section>

      {/* Staking Preview */}
      <section className="container">
        <div className="max-w-2xl mx-auto">
          <StakingWidget variant="detailed" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-surface">
        <div className="container py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-display font-bold text-primary-500">$2.5M+</div>
              <div className="text-body text-text-secondary">Total Staked</div>
            </div>
            <div>
              <div className="text-display font-bold text-accent-500">150+</div>
              <div className="text-body text-text-secondary">Presales Secured</div>
            </div>
            <div>
              <div className="text-display font-bold text-secondary-500">95%</div>
              <div className="text-body text-text-secondary">Success Rate</div>
            </div>
            <div>
              <div className="text-display font-bold text-primary-500">5,000+</div>
              <div className="text-body text-text-secondary">Active Users</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;