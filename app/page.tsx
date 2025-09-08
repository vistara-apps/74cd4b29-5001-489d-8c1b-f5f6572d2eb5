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
import { ToastContainer } from '@/components/ui/Toast';
import { LoadingOverlay } from '@/components/ui/LoadingSpinner';
import { SkeletonGrid, SkeletonMetricCard } from '@/components/ui/SkeletonLoader';
import { EmptyState } from '@/components/dashboard/EmptyState';
import { useToast } from '@/lib/hooks/useToast';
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
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  
  const handleCreateToken = async (data: TokenForm) => {
    console.log('Creating token:', data);
    
    // Simulate deployment with toast notifications
    setIsCreating(true);
    
    try {
      // Show loading toast
      const loadingToastId = toast.info('Deploying token contract...', 'This may take a few moments', 0);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Remove loading toast and show success
      toast.removeToast(loadingToastId);
      toast.success(
        'Token deployed successfully!', 
        `${data.name} (${data.symbol}) has been deployed to Base network`
      );
      
      setActiveView('dashboard');
    } catch (error) {
      toast.error(
        'Deployment failed', 
        'There was an error deploying your token. Please try again.'
      );
    } finally {
      setIsCreating(false);
    }
  };
  
  const renderContent = () => {
    switch (activeView) {
      case 'create':
        return (
          <div className="max-w-4xl mx-auto">
            <TokenCreationForm 
              onSubmit={handleCreateToken}
              loading={isCreating}
            />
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
            
            {MOCK_DATA.projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_DATA.projects.map((project) => (
                  <ProjectCard
                    key={project.projectId}
                    project={project}
                    onManage={(id) => {
                      toast.info('Project management', `Managing project ${id}`);
                    }}
                    onCreatePresale={(id) => {
                      toast.info('Creating presale', `Setting up presale for project ${id}`);
                    }}
                  />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={Coins}
                title="No projects yet"
                description="Create your first token project to get started with TokenForge. Deploy custom ERC-20 tokens on Base network with just a few clicks."
                action={{
                  label: "Create Your First Token",
                  onClick: () => setActiveView('create')
                }}
              />
            )}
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
              
              {MOCK_DATA.projects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MOCK_DATA.projects.slice(0, 3).map((project) => (
                    <ProjectCard
                      key={project.projectId}
                      project={project}
                      onManage={(id) => {
                        toast.info('Project management', `Managing project ${id}`);
                      }}
                      onCreatePresale={(id) => {
                        toast.info('Creating presale', `Setting up presale for project ${id}`);
                      }}
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={Coins}
                  title="No projects yet"
                  description="Get started by creating your first token project. TokenForge makes it easy to deploy custom ERC-20 tokens on Base network."
                  action={{
                    label: "Create Your First Token",
                    onClick: () => setActiveView('create')
                  }}
                />
              )}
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
            <LoadingOverlay isLoading={isLoading} text="Loading...">
              {renderContent()}
            </LoadingOverlay>
          </main>
        </div>
      </div>
      
      {/* Toast notifications */}
      <ToastContainer 
        toasts={toast.toasts} 
        onClose={toast.removeToast} 
      />
    </FrameWrapper>
  );
}
