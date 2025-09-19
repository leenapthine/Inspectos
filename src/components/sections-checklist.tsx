import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ChevronLeft, 
  Camera, 
  Mic, 
  Home,
  Triangle,
  ChefHat,
  Bath,
  Zap,
  Thermometer
} from 'lucide-react';
import type { Screen, Inspection } from '../App';

interface SectionsChecklistProps {
  inspection: Inspection | null;
  onNavigate: (screen: Screen) => void;
  onUpdateInspection: (inspection: Inspection) => void;
}

const sections = [
  {
    id: 'exterior',
    name: 'Exterior',
    icon: Home,
    itemCount: 3,
    color: 'bg-blue-100 text-blue-800'
  },
  {
    id: 'roof',
    name: 'Roof', 
    icon: Triangle,
    itemCount: 2,
    color: 'bg-orange-100 text-orange-800'
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    icon: ChefHat,
    itemCount: 4,
    color: 'bg-green-100 text-green-800'
  },
  {
    id: 'bathroom',
    name: 'Bathroom',
    icon: Bath,
    itemCount: 2,
    color: 'bg-purple-100 text-purple-800'
  },
  {
    id: 'electrical',
    name: 'Electrical Panel',
    icon: Zap,
    itemCount: 5,
    color: 'bg-yellow-100 text-yellow-800'
  },
  {
    id: 'hvac',
    name: 'HVAC',
    icon: Thermometer,
    itemCount: 3,
    color: 'bg-red-100 text-red-800'
  }
];

export function SectionsChecklist({ inspection, onNavigate, onUpdateInspection }: SectionsChecklistProps) {
  const addQuickItem = (sectionId: string, type: 'photo' | 'voice') => {
    if (!inspection) return;
    
    // Mock adding an item - in real app this would capture photo/voice
    console.log(`Adding ${type} to ${sectionId}`);
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate('capture')}
          className="p-0 h-auto"
        >
          <ChevronLeft size={24} />
        </Button>
        <div className="flex-1">
          <h1 className="font-semibold text-gray-900">Sections Checklist</h1>
          <p className="text-sm text-gray-600">{inspection?.address}</p>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="px-6 py-4 bg-blue-50 border-b border-gray-200">
        <div className="flex items-center justify-between mb-2">
          <h2 className="font-medium text-gray-900">Inspection Progress</h2>
          <span className="text-sm text-gray-600">
            {inspection?.findings.length || 0} findings • {inspection?.photos.length || 0} photos
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-blue-600 h-2 rounded-full w-1/3"></div>
        </div>
        <p className="text-xs text-gray-600 mt-1">4 of 6 sections started</p>
      </div>

      {/* Sections Grid */}
      <div className="flex-1 px-6 py-4">
        <div className="grid grid-cols-1 gap-3">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <Card 
                key={section.id}
                className="p-4 border border-gray-200 rounded-lg bg-white hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${section.color} flex items-center justify-center`}>
                    <Icon size={20} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{section.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        {section.itemCount} items
                      </Badge>
                      <span className="text-xs text-gray-500">
                        Last updated 2:41 PM
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => addQuickItem(section.id, 'photo')}
                      className="w-8 h-8 p-0 hover:bg-blue-100"
                    >
                      <Camera size={16} className="text-blue-600" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => addQuickItem(section.id, 'voice')}
                      className="w-8 h-8 p-0 hover:bg-red-100"
                    >
                      <Mic size={16} className="text-red-600" />
                    </Button>
                  </div>
                </div>

                {/* Mini preview of items */}
                <div className="mt-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Recent: GFCI outlet missing</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-4 bg-gray-200 rounded"></div>
                      <div className="w-4 h-4 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onNavigate('capture')}
          >
            Back to Capture
          </Button>
          <Button 
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            onClick={() => onNavigate('report')}
          >
            Generate Report
          </Button>
        </div>
      </div>
    </div>
  );
}