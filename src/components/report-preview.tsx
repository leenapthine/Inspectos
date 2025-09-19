import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { 
  ChevronLeft, 
  Download, 
  Share, 
  MapPin, 
  Clock,
  Camera
} from 'lucide-react';
import type { Screen, Inspection } from '../App';

interface ReportPreviewProps {
  inspection: Inspection | null;
  onNavigate: (screen: Screen) => void;
}

export function ReportPreview({ inspection, onNavigate }: ReportPreviewProps) {
  const defaultFindings = [
    "Roof: missing shingles at NE corner; recommend patch within 30 days.",
    "Electrical: GFCI not present near sink; recommend install.",
    "HVAC: filter overdue for replacement; air flow restricted.",
    "Plumbing: minor leak detected under kitchen sink; needs attention."
  ];

  const findings = inspection?.findings.length ? inspection.findings : defaultFindings;
  const photos = inspection?.photos || [];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate('list')}
          className="p-0 h-auto"
        >
          <ChevronLeft size={24} />
        </Button>
        <div className="flex-1">
          <h1 className="font-semibold text-gray-900">Report Preview</h1>
          <p className="text-sm text-gray-600">Inspection Report</p>
        </div>
      </div>

      {/* PDF Preview Frame */}
      <div className="flex-1 px-4 py-4 bg-gray-100 overflow-y-auto">
        <Card className="bg-white shadow-lg mx-auto max-w-sm">
          {/* PDF Header Bar */}
          <div className="h-8 bg-red-600 flex items-center px-3 rounded-t-lg">
            <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
            <span className="text-white text-xs font-medium">PDF Report</span>
          </div>

          {/* Report Content */}
          <div className="p-4 space-y-4">
            {/* Property Header */}
            <div className="text-center border-b border-gray-200 pb-4">
              <h1 className="text-lg font-bold text-gray-900">HOME INSPECTION REPORT</h1>
              <div className="mt-2 space-y-1">
                <p className="font-medium">{inspection?.address || '123 Oak Street, Victoria BC'}</p>
                <p className="text-sm text-gray-600">{inspection?.date || 'Sept 18, 2025'} • Inspector: {inspection?.inspector || 'Lee Napthine'}</p>
              </div>
            </div>

            {/* Summary */}
            <div>
              <h2 className="font-semibold text-gray-900 mb-2">Executive Summary</h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                Inspection completed on {inspection?.date || 'Sept 18, 2025'}. {findings.length} findings identified requiring attention. 
                Property shows overall good condition with minor maintenance items noted.
              </p>
            </div>

            <Separator />

            {/* Findings */}
            <div>
              <h2 className="font-semibold text-gray-900 mb-3">Findings & Recommendations</h2>
              <div className="space-y-2">
                {findings.map((finding, index) => (
                  <div key={index} className="text-sm">
                    <span className="font-medium text-gray-800">
                      {String(index + 1).padStart(2, '0')}.
                    </span>
                    <span className="text-gray-700 ml-2">{finding}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Photo Plates */}
            <div>
              <h2 className="font-semibold text-gray-900 mb-3">
                Photo Documentation ({photos.length + 3})
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {/* Sample photos */}
                {[
                  { caption: 'Kitchen GFCI missing', time: '2:41 PM' },
                  { caption: 'HVAC filter overdue', time: '2:38 PM' },
                  { caption: 'Attic insulation uneven', time: '2:35 PM' }
                ].concat(photos.map(p => ({ caption: p.caption, time: p.timestamp }))).map((photo, index) => (
                  <div key={index} className="border border-gray-200 rounded">
                    <div className="aspect-square bg-gray-100 flex items-center justify-center">
                      <Camera size={16} className="text-gray-400" />
                    </div>
                    <div className="p-2">
                      <p className="text-xs font-medium text-gray-800">{photo.caption}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
                        <Clock size={10} />
                        <span>{photo.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            {/* Chain of Custody */}
            <div className="bg-gray-50 p-3 rounded">
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Chain of Custody</h3>
              <div className="space-y-1 text-xs text-gray-600">
                <div className="flex items-center gap-1">
                  <Clock size={10} />
                  <span>Captured: Sept 18, 2025 2:35-2:45 PM</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={10} />
                  <span>GPS: 48.4284° N, 123.3656° W</span>
                </div>
                <div>Device: iPhone 15 Pro • App v2.1.0</div>
              </div>
            </div>

            {/* Footer */}
            <div className="text-center pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                Report generated by HomeInspect Pro
              </p>
              <p className="text-xs text-gray-500">
                Page 1 of 1 • {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Fixed Bottom Actions */}
      <div className="px-6 py-4 bg-white border-t border-gray-200">
        <div className="flex gap-3 mb-2">
          <Button 
            variant="outline" 
            className="flex-1 flex items-center gap-2"
          >
            <Download size={16} />
            Export PDF
          </Button>
          <Button 
            variant="outline" 
            className="flex-1 flex items-center gap-2"
          >
            <Share size={16} />
            Share Link
          </Button>
        </div>
        <Button 
          className="w-full bg-green-600 hover:bg-green-700 text-white"
          onClick={() => onNavigate('sign')}
        >
          Sign & Finalize
        </Button>
      </div>
    </div>
  );
}