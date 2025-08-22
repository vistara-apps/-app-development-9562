import React from 'react';
import { Zap } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-gray-200 mt-20">
      <div className="container py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="h-6 w-6 text-primary-500" />
            <span className="text-body font-semibold text-text-primary">PumpPorter</span>
          </div>
          <p className="text-caption text-text-secondary">
            © 2024 PumpPorter. Secure your presale edge.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;