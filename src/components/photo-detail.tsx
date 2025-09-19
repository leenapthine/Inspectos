import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  ChevronLeft, 
  MapPin, 
  Clock, 
  Tag,
  Share,
  Trash2,
  Camera
} from 'lucide-react';
import type { Screen, Photo } from '../App';

interface PhotoDetailProps {
  photo: Photo | null;
  onNavigate: (screen: Screen) => void;
  onBack: () => void;
}

const availableTags = [
  'Roof', 'Electrical', 'Plumbing', 'HVAC', 'Structure', 'Safety', 'Exterior', 'Interior'
];

export function PhotoDetail({ photo, onNavigate, onBack }: PhotoDetailProps) {
  const [caption, setCaption] = useState(photo?.caption || '');
  const [selectedTags, setSelectedTags] = useState<string[]>(photo?.tags || []);

  if (!photo) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-gray-500">No photo selected</p>
      </div>
    );
  }

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-4">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onBack}
          className="p-0 h-auto"
        >
          <ChevronLeft size={24} />
        </Button>
        <div className="flex-1">
          <h1 className="font-semibold text-gray-900">Photo Detail</h1>
          <p className="text-sm text-gray-600">Captured {photo.timestamp}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" className="p-1">
            <Share size={18} />
          </Button>
          <Button variant="ghost" size="sm" className="p-1 text-red-600 hover:text-red-700">
            <Trash2 size={18} />
          </Button>
        </div>
      </div>

      {/* Large Photo */}
      <div className="px-6 py-4">
        <div className="aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
            <Camera size={48} className="text-gray-600" />
          </div>
        </div>
      </div>

      {/* Photo Metadata */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2 text-sm">
            <Clock size={16} className="text-gray-500" />
            <span className="text-gray-700">{photo.timestamp}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <MapPin size={16} className="text-gray-500" />
            <span className="text-gray-700">GPS Location</span>
          </div>
        </div>
        <div className="mt-2">
          <p className="text-xs text-gray-500">{photo.gps}</p>
        </div>
      </div>

      {/* Caption */}
      <div className="px-6 py-4 border-b border-gray-200">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Caption
        </label>
        <Input
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          placeholder="Add a caption for this photo..."
          className="w-full"
        />
      </div>

      {/* Tags */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-3">
          <Tag size={16} className="text-gray-500" />
          <label className="text-sm font-medium text-gray-700">Tags</label>
        </div>
        <div className="flex flex-wrap gap-2">
          {availableTags.map((tag) => (
            <Badge
              key={tag}
              variant={selectedTags.includes(tag) ? "default" : "outline"}
              className={`
                cursor-pointer px-3 py-1
                ${selectedTags.includes(tag)
                  ? 'bg-blue-100 text-blue-800 border-blue-200'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                }
              `}
              onClick={() => toggleTag(tag)}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      {/* Auto-generated Stamps */}
      <div className="px-6 py-4 flex-1">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Auto-Generated Metadata</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">File Size:</span>
            <span className="text-gray-900">2.4 MB</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Resolution:</span>
            <span className="text-gray-900">3024 × 4032</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Device:</span>
            <span className="text-gray-900">iPhone 15 Pro</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Inspection ID:</span>
            <span className="text-gray-900">INS-{photo.id}</span>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={onBack}
          >
            Cancel
          </Button>
          <Button 
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
            onClick={onBack}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}