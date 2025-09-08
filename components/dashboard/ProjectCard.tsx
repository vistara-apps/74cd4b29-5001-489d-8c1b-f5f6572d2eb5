'use client';

import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { formatAddress, formatDate } from '@/lib/utils';
import { type TokenProject } from '@/lib/types';
import { STATUS_COLORS } from '@/lib/constants';
import { ExternalLink, Settings2, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: TokenProject;
  onManage?: (projectId: string) => void;
  onCreatePresale?: (projectId: string) => void;
}

export function ProjectCard({ project, onManage, onCreatePresale }: ProjectCardProps) {
  const statusColor = STATUS_COLORS[project.deploymentStatus];
  
  return (
    <Card variant="elevated" className="hover:scale-[1.02] transition-transform duration-200">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-text-primary">{project.name}</h3>
            <p className="text-text-secondary">{project.symbol}</p>
          </div>
          
          <div className="flex items-center gap-2">
            <span className={cn('text-xs px-2 py-1 rounded-full bg-surface', statusColor)}>
              {project.deploymentStatus}
            </span>
          </div>
        </div>
        
        {/* Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-text-secondary">Supply</p>
            <p className="text-text-primary font-medium">{Number(project.initialSupply).toLocaleString()}</p>
          </div>
          <div>
            <p className="text-text-secondary">Decimals</p>
            <p className="text-text-primary font-medium">{project.decimals}</p>
          </div>
        </div>
        
        {/* Contract Address */}
        {project.contractAddress && (
          <div className="flex items-center gap-2 p-3 bg-bg/50 rounded-lg">
            <div className="flex-1">
              <p className="text-text-secondary text-xs">Contract Address</p>
              <p className="text-text-primary font-mono text-sm">
                {formatAddress(project.contractAddress)}
              </p>
            </div>
            <button className="p-1 hover:bg-surface/50 rounded">
              <ExternalLink className="w-4 h-4 text-text-secondary" />
            </button>
          </div>
        )}
        
        {/* Created Date */}
        <p className="text-text-secondary text-xs">
          Created {formatDate(project.createdAt)}
        </p>
        
        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onManage?.(project.projectId)}
            className="flex-1"
          >
            <Settings2 className="w-4 h-4 mr-2" />
            Manage
          </Button>
          
          {project.deploymentStatus === 'deployed' && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onCreatePresale?.(project.projectId)}
              className="flex-1"
            >
              <TrendingUp className="w-4 h-4 mr-2" />
              Pre-Sale
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
