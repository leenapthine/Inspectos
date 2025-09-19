import React, { useState } from 'react';
import { Button } from './ui/button';
import { 
  X,
  Camera,
  RotateCcw,
  Check
} from 'lucide-react';
import type { Screen, Inspection, Photo } from '../App';

interface PhotoCaptureScreenProps {
  inspection: Inspection | null;
  onNavigate: (screen: Screen) => void;
  onUpdateInspection: (inspection: Inspection) => void;
}

export function PhotoCaptureScreen({ inspection, onNavigate, onUpdateInspection }: PhotoCaptureScreenProps) {
  const [photoTaken, setPhotoTaken] = useState(false);

  const handleShutter = () => {
    setPhotoTaken(true);
  };

  const handleRetake = () => {
    setPhotoTaken(false);
  };

  const handleUsePhoto = () => {
    if (inspection) {
      const newPhoto: Photo = {
        id: Date.now().toString(),
        url: '/api/placeholder/400/300',
        caption: `Photo ${inspection.photos.length + 1}`,
        timestamp: new Date().toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit',
          hour12: true 
        }),
        gps: '48.4284° N, 123.3656° W',
        tags: []
      };
      
      const updatedInspection = {
        ...inspection,
        photos: [...inspection.photos, newPhoto]
      };
      
      onUpdateInspection(updatedInspection);
    }
    onNavigate('capture');
  };

  return (
    <div className="h-full flex flex-col bg-black relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => onNavigate('capture')}
            className="p-2 text-white hover:bg-white/20"
          >
            <X size={24} />
          </Button>
          <div className="text-white text-center">
            <h1 className="font-medium">Camera</h1>
          </div>
          <div className="w-10" /> {/* Spacer */}
        </div>
      </div>

      {/* Camera Viewfinder */}
      <div className="flex-1 relative">
        {photoTaken ? (
          // Photo Preview
          <div className="w-full h-full bg-gray-300 flex items-center justify-center">
            <div className="text-center text-gray-600">
              <Camera size={64} className="mx-auto mb-4" />
              <p className="text-lg">Photo Preview</p>
              <p className="text-sm">Sample captured photo</p>
            </div>
          </div>
        ) : (
          // Live Camera View (Mock)
          <div className="w-full h-full bg-gray-800 flex items-center justify-center relative">
            {/* Camera Grid Lines */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="w-full h-full grid grid-cols-3 grid-rows-3">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="border border-white/20" />
                ))}
              </div>
            </div>
            
            <div className="text-center text-white/70">
              <Camera size={64} className="mx-auto mb-4" />
              <p className="text-lg">Camera Viewfinder</p>
              <p className="text-sm">Position subject and tap to capture</p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="absolute bottom-0 left-0 right-0 bg-black p-6">
        {photoTaken ? (
          // Photo Review Controls
          <div className="flex items-center justify-center gap-12">
            <Button
              onClick={handleRetake}
              className="flex flex-col items-center gap-2 bg-transparent hover:bg-white/10 text-white p-4"
            >
              <div className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center">
                <RotateCcw size={24} />
              </div>
              <span className="text-sm">Retake</span>
            </Button>

            <Button
              onClick={handleUsePhoto}
              className="flex flex-col items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full"
            >
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
                <Check size={28} />
              </div>
              <span className="text-sm">Use Photo</span>
            </Button>
          </div>
        ) : (
          // Capture Controls
          <div className="flex items-center justify-center">
            <Button
              onClick={handleShutter}
              className="w-20 h-20 rounded-full border-4 border-white bg-white hover:bg-gray-100 flex items-center justify-center transition-all duration-150 active:scale-95"
            >
              <div className="w-16 h-16 rounded-full bg-white border-2 border-gray-300" />
            </Button>
          </div>
        )}
      </div>

      {/* Focus Indicator (when not showing photo) */}
      {!photoTaken && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="w-24 h-24 border-2 border-white/50 rounded-lg animate-pulse" />
        </div>
      )}
    </div>
  );
}