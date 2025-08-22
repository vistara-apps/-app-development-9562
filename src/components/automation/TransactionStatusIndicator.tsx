import React from 'react';
import { CheckCircle, Clock, XCircle } from 'lucide-react';

interface TransactionStatusIndicatorProps {
  variant: 'pending' | 'success' | 'failed';
  message?: string;
}

const TransactionStatusIndicator: React.FC<TransactionStatusIndicatorProps> = ({
  variant,
  message,
}) => {
  const configs = {
    pending: {
      icon: Clock,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      label: 'Processing',
    },
    success: {
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      label: 'Completed',
    },
    failed: {
      icon: XCircle,
      color: 'text-red-500',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      label: 'Failed',
    },
  };

  const config = configs[variant];
  const Icon = config.icon;

  return (
    <div className={`flex items-center space-x-3 p-3 rounded-lg border ${config.bgColor} ${config.borderColor}`}>
      <Icon className={`h-5 w-5 ${config.color}`} />
      <div>
        <div className={`font-medium ${config.color}`}>{config.label}</div>
        {message && (
          <div className="text-caption text-text-secondary">{message}</div>
        )}
      </div>
    </div>
  );
};

export default TransactionStatusIndicator;