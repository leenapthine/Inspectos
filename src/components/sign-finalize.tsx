import React, { useState } from 'react';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { Separator } from './ui/separator';
import { 
  ChevronLeft, 
  PenTool, 
  CheckCircle,
  AlertTriangle,
  FileCheck
} from 'lucide-react';
import type { Screen, Inspection } from '../App';

interface SignFinalizeProps {
  inspection: Inspection | null;
  onNavigate: (screen: Screen) => void;
  onUpdateInspection: (inspection: Inspection) => void;
}

export function SignFinalize({ inspection, onNavigate, onUpdateInspection }: SignFinalizeProps) {
  const [isSigned, setIsSigned] = useState(false);
  const [disclaimerAccepted, setDisclaimerAccepted] = useState(false);
  const [qualityCheckAccepted, setQualityCheckAccepted] = useState(false);

  const handleSign = () => {
    setIsSigned(true);
  };

  const handleFinalize = () => {
    if (inspection && isSigned && disclaimerAccepted && qualityCheckAccepted) {
      const finalizedInspection = {
        ...inspection,
        status: 'Ready' as const
      };
      onUpdateInspection(finalizedInspection);
      onNavigate('list');
    }
  };

  const canFinalize = isSigned && disclaimerAccepted && qualityCheckAccepted;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate('report')}
          className="p-0 h-auto"
        >
          <ChevronLeft size={24} />
        </Button>
        <div className="flex-1">
          <h1 className="font-semibold text-gray-900">Sign & Finalize</h1>
          <p className="text-sm text-gray-600">{inspection?.address}</p>
        </div>
      </div>

      {/* Inspection Summary */}
      <div className="px-6 py-4 bg-blue-50 border-b border-gray-200">
        <h2 className="font-medium text-gray-900 mb-2">Inspection Summary</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Findings:</span>
            <span className="ml-2 font-medium">{inspection?.findings.length || 4}</span>
          </div>
          <div>
            <span className="text-gray-600">Photos:</span>
            <span className="ml-2 font-medium">{inspection?.photos.length || 3}</span>
          </div>
          <div>
            <span className="text-gray-600">Sections:</span>
            <span className="ml-2 font-medium">6 of 6</span>
          </div>
          <div>
            <span className="text-gray-600">Duration:</span>
            <span className="ml-2 font-medium">45 min</span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Quality Checklist */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="font-medium text-gray-900 mb-3">Quality Checklist</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Checkbox 
                id="quality-check"
                checked={qualityCheckAccepted}
                onCheckedChange={(checked) => setQualityCheckAccepted(checked as boolean)}
              />
              <label htmlFor="quality-check" className="text-sm text-gray-700">
                I have reviewed all findings and photos for accuracy and completeness
              </label>
            </div>
          </div>
        </div>

        {/* Digital Signature */}
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="font-medium text-gray-900 mb-3">Digital Signature</h3>
          
          {!isSigned ? (
            <div>
              <div className="border-2 border-dashed border-gray-300 rounded-lg h-32 flex items-center justify-center mb-4">
                <div className="text-center">
                  <PenTool size={24} className="text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Tap to sign digitally</p>
                </div>
              </div>
              <Button 
                onClick={handleSign}
                variant="outline" 
                className="w-full flex items-center gap-2"
              >
                <PenTool size={16} />
                Sign Report
              </Button>
            </div>
          ) : (
            <div className="border border-green-200 bg-green-50 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle size={20} className="text-green-600" />
                <span className="font-medium text-green-800">Digitally Signed</span>
              </div>
              <p className="text-sm text-green-700">
                Signed by {inspection?.inspector || 'Lee Napthine'}
              </p>
              <p className="text-xs text-green-600 mt-1">
                {new Date().toLocaleString()} • Digital signature verified
              </p>
            </div>
          )}
        </div>

        {/* Legal Disclaimer */}
        <div className="px-6 py-4">
          <h3 className="font-medium text-gray-900 mb-3">Legal Disclaimer</h3>
          
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-4">
            <div className="flex items-start gap-2">
              <AlertTriangle size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm text-amber-800">
                <p className="font-medium mb-1">Important Notice</p>
                <p className="text-xs leading-relaxed">
                  This inspection report is based on visual observations at the time of inspection. 
                  Hidden defects may not be apparent. This report does not constitute a warranty 
                  or guarantee of the property condition.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <Checkbox 
                id="disclaimer"
                checked={disclaimerAccepted}
                onCheckedChange={(checked) => setDisclaimerAccepted(checked as boolean)}
              />
              <label htmlFor="disclaimer" className="text-sm text-gray-700 leading-relaxed">
                I acknowledge that this inspection is visual only and limited in scope. 
                I understand the limitations outlined in the service agreement and accept 
                responsibility for the accuracy of this report.
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onNavigate('report')}
          >
            Back to Preview
          </Button>
          <Button 
            onClick={handleFinalize}
            disabled={!canFinalize}
            className={`
              flex-1 flex items-center gap-2
              ${canFinalize 
                ? 'bg-green-600 hover:bg-green-700 text-white' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            <FileCheck size={16} />
            Mark as Ready
          </Button>
        </div>
        
        {!canFinalize && (
          <p className="text-xs text-gray-500 text-center mt-2">
            Complete all steps above to finalize inspection
          </p>
        )}
      </div>
    </div>
  );
}