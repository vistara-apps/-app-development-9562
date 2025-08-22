import React, { useState } from 'react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import TransactionStatusIndicator from '../components/automation/TransactionStatusIndicator';
import { Zap, Settings, Plus, Play, Pause } from 'lucide-react';

const AutomationPage: React.FC = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newConfig, setNewConfig] = useState({
    presaleId: '',
    allocationAmount: '',
    triggerConditions: '',
  });

  const automationConfigs = [
    {
      id: '1',
      presaleName: 'DeFiMax Protocol',
      allocationAmount: '$5,000',
      triggerConditions: 'Min 1000 PUMP staked',
      status: 'active',
      deploymentStatus: 'pending',
    },
    {
      id: '2',
      presaleName: 'MetaVerse Finance',
      allocationAmount: '$10,000',
      triggerConditions: 'Gold tier required',
      status: 'paused',
      deploymentStatus: 'success',
    },
  ];

  const handleCreateConfig = () => {
    console.log('Creating automation config:', newConfig);
    setShowCreateForm(false);
    setNewConfig({ presaleId: '', allocationAmount: '', triggerConditions: '' });
  };

  return (
    <div className="container py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-display font-bold text-text-primary">Investment Automation</h1>
        <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
          Set up automated fund deployment into presales based on your predefined criteria
        </p>
      </div>

      {/* Create New Configuration */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-h2 font-semibold text-text-primary">Automation Configurations</h2>
          <Button onClick={() => setShowCreateForm(!showCreateForm)}>
            <Plus className="h-4 w-4 mr-2" />
            New Configuration
          </Button>
        </div>

        {showCreateForm && (
          <div className="border-t pt-6 mt-6 space-y-4">
            <h3 className="text-h2 font-semibold text-text-primary">Create New Automation</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Presale Selection"
                placeholder="Select presale..."
                value={newConfig.presaleId}
                onChange={(e) => setNewConfig({ ...newConfig, presaleId: e.target.value })}
              />
              
              <Input
                label="Allocation Amount"
                placeholder="$0.00"
                value={newConfig.allocationAmount}
                onChange={(e) => setNewConfig({ ...newConfig, allocationAmount: e.target.value })}
              />
            </div>

            <Input
              label="Trigger Conditions"
              placeholder="e.g., Min 500 PUMP staked, Gold tier active"
              value={newConfig.triggerConditions}
              onChange={(e) => setNewConfig({ ...newConfig, triggerConditions: e.target.value })}
            />

            <div className="flex space-x-3">
              <Button onClick={handleCreateConfig}>Create Configuration</Button>
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* Active Configurations */}
      <div className="space-y-6">
        {automationConfigs.map((config) => (
          <Card key={config.id} className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="space-y-2">
                <h3 className="text-h2 font-semibold text-text-primary">{config.presaleName}</h3>
                <p className="text-body text-text-secondary">
                  Allocation: <span className="font-medium">{config.allocationAmount}</span>
                </p>
                <p className="text-caption text-text-secondary">
                  Trigger: {config.triggerConditions}
                </p>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-caption font-medium ${
                  config.status === 'active' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {config.status.charAt(0).toUpperCase() + config.status.slice(1)}
                </span>
                
                <Button variant="outline" size="sm">
                  {config.status === 'active' ? (
                    <>
                      <Pause className="h-4 w-4 mr-1" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-1" />
                      Resume
                    </>
                  )}
                </Button>
                
                <Button variant="ghost" size="sm">
                  <Settings className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <TransactionStatusIndicator 
                  variant={config.deploymentStatus as any}
                  message={
                    config.deploymentStatus === 'pending' 
                      ? 'Waiting for presale to begin'
                      : config.deploymentStatus === 'success'
                      ? 'Successfully deployed $5,000'
                      : 'Deployment failed - insufficient balance'
                  }
                />
                
                <div className="text-right text-caption text-text-secondary">
                  <div>Last updated: 2 hours ago</div>
                  <div>Next check: 30 minutes</div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Automation Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 text-center">
          <Zap className="h-8 w-8 text-primary-500 mx-auto mb-3" />
          <div className="text-h2 font-bold text-text-primary mb-1">8</div>
          <div className="text-body text-text-secondary">Active Automations</div>
        </Card>
        
        <Card className="p-6 text-center">
          <Settings className="h-8 w-8 text-secondary-500 mx-auto mb-3" />
          <div className="text-h2 font-bold text-text-primary mb-1">$50K</div>
          <div className="text-body text-text-secondary">Auto-Deployed</div>
        </Card>
        
        <Card className="p-6 text-center">
          <Plus className="h-8 w-8 text-accent-500 mx-auto mb-3" />
          <div className="text-h2 font-bold text-text-primary mb-1">95%</div>
          <div className="text-body text-text-secondary">Success Rate</div>
        </Card>
      </div>
    </div>
  );
};

export default AutomationPage;