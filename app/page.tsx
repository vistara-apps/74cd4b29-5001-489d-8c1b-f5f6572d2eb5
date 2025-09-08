'use client';

import { useState } from 'react';
import { FrameWrapper } from '@/components/ui/FrameWrapper';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { MetricCard } from '@/components/dashboard/MetricCard';
import { ProjectCard } from '@/components/dashboard/ProjectCard';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { TokenCreationForm } from '@/components/forms/TokenCreationForm';
import { X402PaymentFlow } from '@/components/payment/X402PaymentFlow';
import { X402Test } from '@/components/test/X402Test';
import { MOCK_DATA } from '@/lib/constants';
import { type TokenCreationForm as TokenForm } from '@/lib/types';
import { 
  Coins, 
  TrendingUp, 
  Gift, 
  Users,
  Plus,
  Sparkles
} from 'lucide-react';

export default function HomePage() {
  const [activeView, setActiveView] = useState('dashboard');
  const [isCreating, setIsCreating] = useState(false);
  const [tokenFormData, setTokenFormData] = useState<TokenForm | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  
  const handleCreateToken = async (data: TokenForm) => {
    console.log('Creating token:', data);
    setTokenFormData(data);
    setShowPayment(true);
  };

  const handlePaymentSuccess = (transactionHash: string) => {
    console.log('Payment successful:', transactionHash);
    // Now proceed with token deployment
    setIsCreating(true);
    setTimeout(() => {
      setIsCreating(false);
      setShowPayment(false);
      setTokenFormData(null);
      setActiveView('dashboard');
      // Show success notification
    }, 3000);
  };

  const handlePaymentError = (error: string) => {
    console.error('Payment failed:', error);
    // Handle payment error
  };
  
  const renderContent = () => {
    switch (activeView) {
      case 'create':
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            {!showPayment ? (
              <TokenCreationForm 
                onSubmit={handleCreateToken}
                loading={isCreating}
              />
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Token Preview */}
                <Card variant="elevated">
                  <h3 className="text-lg font-semibold text-text-primary mb-4">Token Preview</h3>
                  {tokenFormData && (
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Name:</span>
                        <span className="text-text-primary font-medium">{tokenFormData.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Symbol:</span>
                        <span className="text-text-primary font-medium">{tokenFormData.symbol}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Supply:</span>
                        <span className="text-text-primary font-medium">
                          {Number(tokenFormData.initialSupply).toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Decimals:</span>
                        <span className="text-text-primary font-medium">{tokenFormData.decimals}</span>
                      </div>
                    </div>
                  )}
                </Card>

                {/* Payment Flow */}
                <X402PaymentFlow
                  amount="0.01"
                  recipient="0x742d35Cc6634C0532925a3b8D4C9db96C4b4c8e6" // Example recipient
                  description={`Deploy ${tokenFormData?.name || 'Token'} Contract`}
                  onPaymentSuccess={handlePaymentSuccess}
                  onPaymentError={handlePaymentError}
                />
              </div>
            )}

            {/* Add test component for development */}
            <div className="mt-8">
              <X402Test />
            </div>
          </div>
        );
        
      case 'projects':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-text-primary">Your Projects</h2>
              <Button onClick={() => setActiveView('create')}>
                <Plus className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_DATA.projects.map((project) => (
                <ProjectCard
                  key={project.projectId}
                  project={project}
                  onManage={(id) => console.log('Manage project:', id)}
                  onCreatePresale={(id) => console.log('Create presale:', id)}
                />
              ))}
            </div>
          </div>
        );
        
      default:
        return (
          <div className="space-y-8">
            {/* Welcome Section */}
            <Card variant="elevated" className="bg-gradient-to-r from-primary/10 to-accent/10 border-gradient">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-text-primary mb-2">
                    Welcome to TokenForge
                  </h2>
                  <p className="text-text-secondary mb-4">
                    Create, deploy, and manage tokens seamlessly on Base network
                  </p>
                  <Button onClick={() => setActiveView('create')}>
                    <Sparkles className="w-4 h-4 mr-2" />
                    Create Your First Token
                  </Button>
                </div>
                <div className="hidden md:block">
                  <div className="w-24 h-24 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                    <Coins className="w-12 h-12 text-white" />
                  </div>
                </div>
              </div>
            </Card>
            
            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard
                title="Total Projects"
                value={MOCK_DATA.projects.length}
                change={{ value: 12, type: 'increase' }}
                icon={Coins}
              />
              <MetricCard
                title="Active Pre-Sales"
                value="1"
                change={{ value: 5, type: 'increase' }}
                icon={TrendingUp}
              />
              <MetricCard
                title="Airdrops Sent"
                value="0"
                icon={Gift}
              />
              <MetricCard
                title="Token Holders"
                value="156"
                change={{ value: 8, type: 'increase' }}
                icon={Users}
              />
            </div>
            
            {/* Recent Projects */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-text-primary">Recent Projects</h2>
                <Button 
                  variant="outline" 
                  onClick={() => setActiveView('projects')}
                >
                  View All
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_DATA.projects.slice(0, 3).map((project) => (
                  <ProjectCard
                    key={project.projectId}
                    project={project}
                    onManage={(id) => console.log('Manage project:', id)}
                    onCreatePresale={(id) => console.log('Create presale:', id)}
                  />
                ))}
              </div>
            </div>
          </div>
        );
    }
  };
  
  return (
    <FrameWrapper>
      <div className="flex min-h-screen">
        <Sidebar 
          activeItem={activeView} 
          onItemClick={setActiveView}
        />
        
        <div className="flex-1 lg:ml-64">
          <Header 
            title={activeView === 'create' ? 'Create Token' : 
                   activeView === 'projects' ? 'Projects' : 'Dashboard'}
            subtitle={activeView === 'dashboard' ? 'Manage your token projects and campaigns' : undefined}
          />
          
          <main className="p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </FrameWrapper>
  );
}
