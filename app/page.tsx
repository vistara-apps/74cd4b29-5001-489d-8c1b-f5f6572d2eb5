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
  
  const handleCreateToken = async (data: TokenForm) => {
    console.log('Creating token:', data);
    // Simulate deployment
    setIsCreating(true);
    setTimeout(() => {
      setIsCreating(false);
      setActiveView('dashboard');
      // Show success notification
    }, 3000);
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
