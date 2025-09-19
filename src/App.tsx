import React, { useState } from 'react';
import { InspectionsList } from './components/inspections-list';
import { CaptureScreen } from './components/capture-screen';
import { PhotoCaptureScreen } from './components/photo-capture-screen';
import { SectionsChecklist } from './components/sections-checklist';
import { ReportPreview } from './components/report-preview';
import { PhotoDetail } from './components/photo-detail';
import { SignFinalize } from './components/sign-finalize';

export type Screen = 'list' | 'capture' | 'photo-capture' | 'sections' | 'report' | 'photo' | 'sign';

export interface Photo {
  id: string;
  url: string;
  caption: string;
  timestamp: string;
  gps: string;
  tags: string[];
}

export interface Inspection {
  id: string;
  address: string;
  date: string;
  status: 'Draft' | 'Ready';
  inspector: string;
  findings: string[];
  photos: Photo[];
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('list');
  const [currentInspection, setCurrentInspection] = useState<Inspection | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const navigateTo = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const selectPhoto = (photo: Photo) => {
    setSelectedPhoto(photo);
    setCurrentScreen('photo');
  };

  const startNewInspection = () => {
    const newInspection: Inspection = {
      id: Date.now().toString(),
      address: '123 Oak Street, Victoria BC',
      date: 'Sept 18, 2025',
      status: 'Draft',
      inspector: 'Lee Napthine',
      findings: [],
      photos: []
    };
    setCurrentInspection(newInspection);
    setCurrentScreen('capture');
  };

  const updateInspection = (inspection: Inspection) => {
    setCurrentInspection(inspection);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'list':
        return (
          <InspectionsList 
            onNavigate={navigateTo}
            onStartNewInspection={startNewInspection}
          />
        );
      case 'capture':
        return (
          <CaptureScreen 
            inspection={currentInspection}
            onNavigate={navigateTo}
            onUpdateInspection={updateInspection}
            onSelectPhoto={selectPhoto}
          />
        );
      case 'photo-capture':
        return (
          <PhotoCaptureScreen 
            inspection={currentInspection}
            onNavigate={navigateTo}
            onUpdateInspection={updateInspection}
          />
        );
      case 'sections':
        return (
          <SectionsChecklist 
            inspection={currentInspection}
            onNavigate={navigateTo}
            onUpdateInspection={updateInspection}
          />
        );
      case 'report':
        return (
          <ReportPreview 
            inspection={currentInspection}
            onNavigate={navigateTo}
          />
        );
      case 'photo':
        return (
          <PhotoDetail 
            photo={selectedPhoto}
            onNavigate={navigateTo}
            onBack={() => setCurrentScreen('capture')}
          />
        );
      case 'sign':
        return (
          <SignFinalize 
            inspection={currentInspection}
            onNavigate={navigateTo}
            onUpdateInspection={updateInspection}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      {/* iPhone Frame */}
      <div className="w-[375px] h-[812px] bg-black rounded-[40px] p-2 shadow-2xl">
        <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative">
          {/* Status Bar */}
          <div className="h-11 bg-white flex items-center justify-between px-6 pt-2">
            <div className="flex items-center gap-1">
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <div className="w-1 h-1 bg-black rounded-full"></div>
              <span className="ml-2 text-sm">Verizon</span>
            </div>
            <div className="text-sm font-medium">9:41 AM</div>
            <div className="flex items-center gap-1">
              <div className="w-6 h-3 border border-black rounded-sm">
                <div className="w-4 h-1.5 bg-black rounded-sm m-0.5"></div>
              </div>
            </div>
          </div>
          
          {/* App Content */}
          <div className="h-[calc(100%-44px)] overflow-hidden">
            {renderScreen()}
          </div>
        </div>
      </div>
    </div>
  );
}