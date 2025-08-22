import React, { useState } from 'react';
import PresaleListItem from '../components/presales/PresaleListItem';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { Search, Filter } from 'lucide-react';

const PresalesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const presales = [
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
    {
      id: '2',
      tokenName: 'MetaVerse Finance',
      tokenSymbol: 'MVF',
      raiseAmount: '$5M',
      startDate: new Date('2024-02-10'),
      endDate: new Date('2024-02-25'),
      allocationLimit: '$25,000',
      discountTier: 20,
      status: 'upcoming' as const,
    },
    {
      id: '3',
      tokenName: 'Quantum Swap',
      tokenSymbol: 'QSWAP',
      raiseAmount: '$1.8M',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-01-30'),
      allocationLimit: '$5,000',
      discountTier: 10,
      status: 'completed' as const,
    },
  ];

  const filteredPresales = presales.filter(presale => {
    const matchesSearch = presale.tokenName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         presale.tokenSymbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || presale.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="container py-8 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-display font-bold text-text-primary">Token Presales</h1>
        <p className="text-body-lg text-text-secondary max-w-2xl mx-auto">
          Discover and participate in exclusive token presales with guaranteed allocation and discounts
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <Input
            placeholder="Search presales..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="upcoming">Upcoming</option>
            <option value="completed">Completed</option>
          </select>
          
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-primary-50 p-6 rounded-lg text-center">
          <div className="text-h1 font-bold text-primary-500 mb-2">12</div>
          <div className="text-body text-text-secondary">Active Presales</div>
        </div>
        <div className="bg-accent-50 p-6 rounded-lg text-center">
          <div className="text-h1 font-bold text-accent-500 mb-2">$15.2M</div>
          <div className="text-body text-text-secondary">Total Raised</div>
        </div>
        <div className="bg-secondary-50 p-6 rounded-lg text-center">
          <div className="text-h1 font-bold text-secondary-500 mb-2">95%</div>
          <div className="text-body text-text-secondary">Success Rate</div>
        </div>
      </div>

      {/* Presale List */}
      <div className="space-y-6">
        {filteredPresales.length > 0 ? (
          filteredPresales.map((presale) => (
            <PresaleListItem key={presale.id} presale={presale} variant={presale.status} />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-body text-text-secondary">No presales found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Load More */}
      {filteredPresales.length > 0 && (
        <div className="text-center">
          <Button variant="outline">Load More Presales</Button>
        </div>
      )}
    </div>
  );
};

export default PresalesPage;