import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { 
  Mic, 
  Square, 
  Camera, 
  ChevronLeft, 
  List, 
  FileText,
  X
} from 'lucide-react';
import type { Screen, Inspection, Photo } from '../App';

interface CaptureScreenProps {
  inspection: Inspection | null;
  onNavigate: (screen: Screen) => void;
  onUpdateInspection: (inspection: Inspection) => void;
  onSelectPhoto: (photo: Photo) => void;
}

const sampleFindings = [
  "Roof: missing shingles at NE corner; recommend patch within 30 days.",
  "Electrical: GFCI not present near sink; recommend install.", 
  "HVAC: filter overdue for replacement; air flow restricted.",
  "Plumbing: minor leak detected under kitchen sink; needs attention.",
  "Structure: foundation crack noted on south wall; monitor for expansion.",
  "Safety: handrail loose on stairway; tighten bolts immediately."
];

export function CaptureScreen({ inspection, onNavigate, onUpdateInspection, onSelectPhoto }: CaptureScreenProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcription, setTranscription] = useState('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  useEffect(() => {
    // Initialize transcription with existing findings
    if (inspection?.findings.length) {
      setTranscription(inspection.findings.map(f => `• ${f}`).join('\n'));
    }
  }, [inspection?.findings]);

  const toggleRecording = () => {
    if (isRecording) {
      // Stop recording - add a new finding
      if (inspection) {
        const randomFinding = sampleFindings[Math.floor(Math.random() * sampleFindings.length)];
        const updatedInspection = {
          ...inspection,
          findings: [...inspection.findings, randomFinding]
        };
        onUpdateInspection(updatedInspection);
        setTranscription(prev => prev + (prev ? '\n' : '') + `• ${randomFinding}`);
      }
      setRecordingTime(0);
    }
    setIsRecording(!isRecording);
  };

  const removePhoto = (photoId: string) => {
    if (inspection) {
      const updatedInspection = {
        ...inspection,
        photos: inspection.photos.filter(p => p.id !== photoId)
      };
      onUpdateInspection(updatedInspection);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full flex flex-col bg-white relative">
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
          <h1 className="font-semibold text-gray-900">Capture</h1>
          <p className="text-sm text-gray-600">{inspection?.address}</p>
        </div>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onNavigate('report')}
          className="p-1"
        >
          <FileText size={20} />
        </Button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Photo Thumbnails Strip */}
        {inspection && inspection.photos.length > 0 && (
          <div className="px-6 py-4 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-3">
              <h3 className="text-sm font-medium text-gray-700">Photos ({inspection.photos.length})</h3>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {inspection.photos.map((photo) => (
                <div 
                  key={photo.id}
                  className="relative flex-shrink-0 group"
                >
                  <div 
                    className="w-16 h-16 bg-gray-200 rounded-lg cursor-pointer hover:opacity-80 transition-opacity overflow-hidden"
                    onClick={() => onSelectPhoto(photo)}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg flex items-center justify-center">
                      <Camera size={20} className="text-gray-600" />
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      removePhoto(photo.id);
                    }}
                    className="absolute -top-2 -right-2 w-6 h-6 p-0 bg-red-500 hover:bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </Button>
                  <div className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-xs px-1 py-0.5 rounded-b-lg">
                    {photo.timestamp}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recording Status & Waveform */}
        {isRecording && (
          <div className="px-6 py-4 bg-red-50 border-b border-red-200">
            <div className="flex items-center justify-center gap-4">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-700 font-medium">Recording</span>
              <span className="text-red-600 font-mono text-lg">{formatTime(recordingTime)}</span>
            </div>
            
            {/* Animated Waveform */}
            <div className="flex items-center gap-1 justify-center mt-3">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i}
                  className="w-1 bg-red-500 rounded-full animate-pulse"
                  style={{ 
                    height: `${Math.random() * 20 + 8}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${0.8 + Math.random() * 0.4}s`
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Transcription Area */}
        <div className="flex-1 px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-700">
              {isRecording ? 'Live Transcription' : 'Inspection Notes'}
            </h3>
            <span className="text-xs text-gray-500">
              {inspection?.findings.length || 0} findings
            </span>
          </div>
          <Textarea
            value={transcription}
            onChange={(e) => setTranscription(e.target.value)}
            placeholder="Voice findings will appear here as bullets..."
            className="w-full h-full resize-none border-gray-200 text-sm min-h-[200px]"
          />
        </div>
      </div>

      {/* Sticky Bottom Control Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex items-end justify-center gap-8">
          {/* Left: Sections Button */}
          <div className="flex flex-col items-center gap-2">
            <Button
              variant="ghost"
              onClick={() => onNavigate('sections')}
              className="w-14 h-14 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center p-0"
            >
              <List size={24} className="text-gray-700" />
            </Button>
            <span className="text-xs text-gray-600">Sections</span>
          </div>

          {/* Center: Record/Stop Button */}
          <div className="flex flex-col items-center gap-2">
            <Button
              onClick={toggleRecording}
              className={`
                w-18 h-18 rounded-full flex items-center justify-center
                ${isRecording 
                  ? 'bg-red-600 hover:bg-red-700' 
                  : 'bg-red-600 hover:bg-red-700'
                }
                text-white transition-all duration-200 active:scale-95
              `}
            >
              {isRecording ? <Square size={28} /> : <Mic size={28} />}
            </Button>
            <span className="text-xs text-gray-600">
              {isRecording ? 'Stop' : 'Record'}
            </span>
          </div>

          {/* Right: Camera Button */}
          <div className="flex flex-col items-center gap-2">
            <Button
              onClick={() => onNavigate('photo-capture')}
              className="w-14 h-14 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center p-0"
            >
              <Camera size={24} className="text-gray-700" />
            </Button>
            <span className="text-xs text-gray-600">Photo</span>
          </div>
        </div>
      </div>

      {/* Bottom Spacer to prevent content from being hidden behind controls */}
      <div className="h-24"></div>
    </div>
  );
}