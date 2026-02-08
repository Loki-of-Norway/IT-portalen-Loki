import React, { useState } from 'react';
import { ClayCard, ClayButton } from './ClayComponents';
import { SHADOWS } from '../constants';
import { Maximize2, X, FileText, Presentation, MonitorPlay } from 'lucide-react';

export interface PresentationItem {
  id: string;
  title: string;
  type: 'pdf' | 'pptx' | 'google-slides';
  url: string;
}

interface PresentationSelectorProps {
  presentations: PresentationItem[];
}

export const PresentationSelector: React.FC<PresentationSelectorProps> = ({ presentations }) => {
  const [selectedId, setSelectedId] = useState(presentations[0]?.id || '');
  const [isFullscreen, setIsFullscreen] = useState(false);

  const selected = presentations.find(p => p.id === selectedId);

  const getEmbedUrl = (item: PresentationItem) => {
    switch (item.type) {
      case 'pdf':
        return item.url;
      case 'pptx':
        // Office Online Viewer for PowerPoint
        const encodedUrl = encodeURIComponent(window.location.origin + item.url);
        return `https://view.officeapps.live.com/op/embed.aspx?src=${encodedUrl}`;
      case 'google-slides':
        return item.url;
      default:
        return item.url;
    }
  };

  const getIcon = (type: PresentationItem['type']) => {
    switch (type) {
      case 'pdf':
        return <FileText size={16} />;
      case 'pptx':
        return <Presentation size={16} />;
      case 'google-slides':
        return <MonitorPlay size={16} />;
    }
  };

  const openFullscreen = () => {
    setIsFullscreen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeFullscreen = () => {
    setIsFullscreen(false);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      {/* Selector Tabs */}
      <div className="flex flex-wrap gap-3 mb-6">
        {presentations.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className={`flex items-center gap-2 px-4 py-3 rounded-2xl font-bold text-sm transition-all duration-200 ${
              selectedId === item.id
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#DB2777] text-white'
                : 'bg-white/70 text-[#635F69] hover:bg-white hover:text-[#7C3AED]'
            }`}
            style={{ boxShadow: selectedId === item.id ? SHADOWS.clayButton : SHADOWS.clayCard }}
          >
            {getIcon(item.type)}
            {item.title}
          </button>
        ))}
      </div>

      {/* Preview Card */}
      {selected && (
        <ClayCard className="p-0! overflow-hidden h-[500px] relative">
          <div className="absolute top-4 right-4 z-20">
            <ClayButton 
              variant="icon" 
              onClick={openFullscreen} 
              aria-label="Åpne fullskjerm"
              style={{ height: '44px', width: '44px' }}
            >
              <Maximize2 size={20} />
            </ClayButton>
          </div>
          
          {selected.type === 'pptx' ? (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4F1FA] to-[#E9E4F5] p-8">
              <Presentation size={64} className="text-[#7C3AED] mb-4" />
              <h3 className="text-xl font-bold text-[#332F3A] mb-2">{selected.title}</h3>
              <p className="text-[#635F69] text-center mb-6">PowerPoint-filer krever fullskjerm for visning</p>
              <ClayButton onClick={openFullscreen}>
                <Maximize2 size={18} className="mr-2" />
                Åpne i fullskjerm
              </ClayButton>
            </div>
          ) : (
            <iframe
              src={getEmbedUrl(selected)}
              className="w-full h-full border-0 rounded-[24px]"
              title={selected.title}
              allowFullScreen
            />
          )}
        </ClayCard>
      )}

      {/* Fullscreen Modal */}
      {isFullscreen && selected && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button
            onClick={closeFullscreen}
            className="absolute top-6 right-6 text-white hover:text-[#DB2777] transition-colors z-50 bg-black/50 rounded-full p-3"
            aria-label="Lukk fullskjerm"
          >
            <X size={32} />
          </button>
          
          <div className="w-full h-full max-w-[95vw] max-h-[90vh]">
            <iframe
              src={getEmbedUrl(selected)}
              className="w-full h-full border-0 rounded-xl bg-white"
              title={selected.title}
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
};
