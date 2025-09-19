import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Plus, ChevronRight } from 'lucide-react';
import type { Screen } from '../App';

interface InspectionsListProps {
  onNavigate: (screen: Screen) => void;
  onStartNewInspection: () => void;
}

const sampleInspections = [
  {
    id: '1',
    address: '456 Maple Drive, Victoria BC',
    date: 'Sept 16, 2025',
    status: 'Ready' as const,
    inspector: 'Lee Napthine'
  },
  {
    id: '2', 
    address: '789 Pine Street, Victoria BC',
    date: 'Sept 14, 2025',
    status: 'Draft' as const,
    inspector: 'Lee Napthine'
  },
  {
    id: '3',
    address: '321 Cedar Avenue, Victoria BC', 
    date: 'Sept 12, 2025',
    status: 'Ready' as const,
    inspector: 'Lee Napthine'
  }
];

export function InspectionsList({ onNavigate, onStartNewInspection }: InspectionsListProps) {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <h1 className="text-2xl font-semibold text-gray-900">Home Inspections</h1>
      </div>

      {/* New Inspection Button */}
      <div className="px-6 py-4">
        <Button 
          onClick={onStartNewInspection}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg h-12 flex items-center justify-center gap-2"
        >
          <Plus size={20} />
          New Inspection
        </Button>
      </div>

      {/* Inspections List */}
      <div className="flex-1 px-6 pb-6">
        <div className="space-y-3">
          {sampleInspections.map((inspection) => (
            <Card 
              key={inspection.id}
              className="p-4 border border-gray-200 rounded-lg bg-white cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => onNavigate('report')}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-medium text-gray-900">{inspection.address}</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{inspection.date}</p>
                  <Badge 
                    variant={inspection.status === 'Ready' ? 'default' : 'secondary'}
                    className={`
                      ${inspection.status === 'Ready' 
                        ? 'bg-green-100 text-green-800 border-green-200' 
                        : 'bg-orange-100 text-orange-800 border-orange-200'
                      }
                    `}
                  >
                    {inspection.status}
                  </Badge>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Bottom Navigation Hint */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          Tap an inspection to view report • Create new to start capturing
        </p>
      </div>
    </div>
  );
}