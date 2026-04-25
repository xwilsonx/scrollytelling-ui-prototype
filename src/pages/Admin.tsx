import React, { useState, useRef } from 'react';
import { usePresentationData } from '../hooks/usePresentationData';
import { BufferedInput } from '../components/BufferedInput';
import { motion, AnimatePresence } from 'motion/react';
import { X, UploadCloud, Image as ImageIcon, AlertCircle, Plus, LayoutTemplate, Layers } from 'lucide-react';
import { cn } from '../lib/utils';

export function Admin() {
  const {
    data,
    isLoading,
    updateHome,
    setHomeImage,
    addPresentationSection,
    updatePresentationSection,
    removePresentationSection,
    addImagesToSection,
    removeImageFromSection,
    updateImageCaptionInSection,
    updateEnding,
    addImagesToEnding,
    removeImageFromEnding,
    updateImageCaptionInEnding
  } = usePresentationData();

  const [activeTab, setActiveTab] = useState<'home' | 'present' | 'ending'>('home');

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 font-sans pt-24 pb-12 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <header>
          <h1 className="text-4xl font-semibold tracking-tight text-black mb-2">
            Gallery Management
          </h1>
          <p className="text-gray-500">
            Build your presentation flow. Changes are saved automatically.
          </p>
        </header>

        {/* Custom Tabs */}
        <div className="flex gap-2 p-1 bg-gray-100 rounded-xl overflow-hidden w-fit">
          <button
            onClick={() => setActiveTab('home')}
            className={cn("px-6 py-2.5 rounded-lg text-sm font-medium transition-colors", activeTab === 'home' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black')}
          >
            <div className="flex items-center gap-2"><LayoutTemplate className="w-4 h-4" /> Home</div>
          </button>
          <button
            onClick={() => setActiveTab('present')}
            className={cn("px-6 py-2.5 rounded-lg text-sm font-medium transition-colors", activeTab === 'present' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black')}
          >
            <div className="flex items-center gap-2"><Layers className="w-4 h-4" /> Presentations</div>
          </button>
          <button
            onClick={() => setActiveTab('ending')}
            className={cn("px-6 py-2.5 rounded-lg text-sm font-medium transition-colors", activeTab === 'ending' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black')}
          >
            <div className="flex items-center gap-2"><ImageIcon className="w-4 h-4" /> Ending Grid</div>
          </button>
        </div>

        {/* Content */}
        <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          {activeTab === 'home' && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Project Name (Top Left)</label>
                <BufferedInput
                  value={data.home.projectName || ''}
                  onChange={(val) => updateHome({ projectName: val })}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
                <BufferedInput
                  value={data.home.subtitle}
                  onChange={(val) => updateHome({ subtitle: val })}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title (accepts newlines)</label>
                <BufferedInput
                  value={data.home.title}
                  onChange={(val) => updateHome({ title: val })}
                  isTextarea
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 resize-y min-h-[100px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Hero Background Image</label>
                <div className="flex gap-4">
                  <UploadZone onUpload={(files) => setHomeImage(files[0])} multiple={false} />
                  {data.home.image && (
                     <div className="relative w-48 aspect-video rounded-xl overflow-hidden border border-gray-200">
                       <img src={data.home.image.url} className="w-full h-full object-cover" />
                       <button onClick={() => updateHome({ image: null })} className="absolute top-2 right-2 p-1 bg-black/50 text-white rounded-full hover:bg-red-500"><X className="w-4 h-4"/></button>
                     </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'present' && (
            <div className="space-y-8">
              {data.presentations.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  No presentation sections yet.
                </div>
              )}
              {data.presentations.map((p, i) => (
                <div key={p.id} className="p-6 bg-gray-50 rounded-xl border border-gray-200 space-y-6">
                  <div className="flex justify-between items-center">
                     <h3 className="text-lg font-semibold">Section {i + 1}</h3>
                     <button onClick={() => removePresentationSection(p.id)} className="text-red-500 text-sm font-medium hover:underline">Remove Section</button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <BufferedInput value={p.title} onChange={(val) => updatePresentationSection(p.id, { title: val })} className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600" isTextarea />
                     </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
                        <BufferedInput value={p.subtitle || ''} onChange={(val) => updatePresentationSection(p.id, { subtitle: val })} className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600" isTextarea />
                     </div>
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Scroll Images</label>
                     <UploadZone onUpload={(files) => addImagesToSection(p.id, files)} multiple={true} />
                     <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                       {p.images.map(img => (
                         <div key={img.id} className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
                           <div className="aspect-video bg-gray-100 relative">
                              <img src={img.url} className="w-full h-full object-cover" />
                              <button onClick={() => removeImageFromSection(p.id, img.id)} className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-full hover:bg-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3 h-3"/></button>
                           </div>
                           <input type="text" value={img.caption || ''} onChange={(e) => updateImageCaptionInSection(p.id, img.id, e.target.value)} placeholder="Caption..." className="w-full text-xs p-2 outline-none" />
                         </div>
                       ))}
                     </div>
                  </div>
                </div>
              ))}
              <div className="flex justify-center">
                <button onClick={addPresentationSection} className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors">
                  <Plus className="w-4 h-4" /> Add Presentation Section
                </button>
              </div>
            </div>
          )}

          {activeTab === 'ending' && (
             <div className="space-y-6">
               <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ending Description</label>
                <BufferedInput
                  value={data.ending.subtitle}
                  onChange={(val) => updateEnding({ subtitle: val })}
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ending Title (accepts newlines)</label>
                <BufferedInput
                  value={data.ending.title}
                  onChange={(val) => updateEnding({ title: val })}
                  isTextarea
                  className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 resize-y min-h-[100px]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Grid Images</label>
                <UploadZone onUpload={(files) => addImagesToEnding(files)} multiple={true} />
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {data.ending.images.map(img => (
                    <div key={img.id} className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col aspect-square">
                      <div className="flex-grow bg-gray-100 relative">
                         <img src={img.url} className="absolute inset-0 w-full h-full object-cover" />
                         <button onClick={() => removeImageFromEnding(img.id)} className="absolute top-1 right-1 p-1 bg-black/50 text-white rounded-full hover:bg-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><X className="w-3 h-3"/></button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
             </div>
          )}
        </div>
      </div>
    </div>
  );
}

function UploadZone({ onUpload, multiple = true }: { onUpload: (files: File[]) => void, multiple?: boolean }) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUpload((Array.from(e.dataTransfer.files) as File[]).filter(f => f.type.startsWith('image/')));
    }
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={cn(
        "flex-1 border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-all",
        isDragging ? "border-red-500 bg-red-50" : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
      )}
    >
      <input type="file" ref={fileInputRef} className="hidden" multiple={multiple} accept="image/*" onChange={(e) => {
        if (e.target.files) onUpload((Array.from(e.target.files) as File[]).filter(f => f.type.startsWith('image/')));
        if (fileInputRef.current) fileInputRef.current.value = '';
      }} />
      <UploadCloud className="w-6 h-6 text-gray-400" />
      <span className="text-sm font-medium text-gray-600">Click or drop image{multiple ? 's' : ''} here</span>
    </div>
  );
}

