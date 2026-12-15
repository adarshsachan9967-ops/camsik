'use client';
import React, { useState } from 'react';
import { ChevronLeft, Search } from 'lucide-react';
import { deviceModels } from '@/lib/casmikData';

interface Props {
  brand: string;
  brandId: string | null;
  categoryId?: string | null;
  selectedModel: string | null;
  selectedStorage: string | null;
  selectedColor: string | null;
  selectedLenses?: { id: string; name: string; price: number }[];
  onSelect: (modelId: string, modelName: string, storage: string, color: string, basePrice: number, lenses?: { id: string; name: string; price: number }[]) => void;
  onBack: () => void;
}

const LENS_MOUNTS = [
  { id: 'all', name: 'All Mounts', keywords: [] },
  { id: 'sony-e', name: 'Sony E / FE Mount', keywords: ['sony e', 'fe', 'e-mount', 'e mount'] },
  { id: 'canon-rf', name: 'Canon RF Mount', keywords: ['canon rf', 'rf mount', 'rf'] },
  { id: 'canon-ef', name: 'Canon EF / EF-S', keywords: ['canon ef', 'ef-s', 'ef mount', 'ef'] },
  { id: 'nikon-z', name: 'Nikon Z Mount', keywords: ['nikon z', 'z mount', 'nikkor z', 'z '] },
  { id: 'nikon-f', name: 'Nikon F Mount', keywords: ['nikon f', 'f mount', 'af-s', 'af-p'] },
  { id: 'fuji-x', name: 'Fujifilm X Mount', keywords: ['fuji x', 'xf', 'xc', 'x-mount', 'fujinon x'] },
  { id: 'mft', name: 'Micro Four Thirds (MFT)', keywords: ['micro four thirds', 'mft', 'm4/3', 'lumix g', 'zuiko'] },
  { id: 'l-mount', name: 'L-Mount (Leica/Panasonic/Sigma)', keywords: ['l-mount', 'lumix s', 'leica l', 'dg dn'] },
  { id: 'pl-mount', name: 'Cinema PL Mount', keywords: ['pl mount', 'cine', 'cinema'] },
];

export default function StepModelSelect({ brand, brandId, categoryId, selectedModel, selectedStorage, selectedColor, selectedLenses = [], onSelect, onBack }: Props) {
  const [selectedMount, setSelectedMount] = useState<string>('all');
  const isLensCategory = categoryId === 'cat-lens';

  const modelsForCat = deviceModels.filter(m => {
    const matchesBrand = brandId ? m.brandId === brandId : true;
    const matchesCat = categoryId ? m.categoryId === categoryId : true;
    return matchesBrand && matchesCat && m.active;
  });

  const models = modelsForCat.length > 0 
    ? modelsForCat 
    : deviceModels.filter(m => (brandId ? m.brandId === brandId : true) && m.active);

  const [query, setQuery] = useState('');
  
  const initialModel = models.find(m => m.id === selectedModel || m.slug === selectedModel) || null;
  const [chosenModel, setChosenModel] = useState<typeof models[0] | null>(initialModel);
  const [chosenStorage, setChosenStorage] = useState<string | null>(selectedStorage || initialModel?.storages[0] || null);
  const [chosenColor, setChosenColor] = useState<string | null>(selectedColor || initialModel?.colors[0] || null);

  React.useEffect(() => {
    if (selectedModel) {
      const found = models.find(m => m.id === selectedModel || m.slug === selectedModel);
      if (found) {
        setChosenModel(found);
        setChosenStorage(selectedStorage || found.storages[0] || null);
        setChosenColor(selectedColor || found.colors[0] || null);
      }
    }
  }, [selectedModel, selectedStorage, selectedColor, models]);

  const isCamera = categoryId === 'cat-dslr' || categoryId === 'cat-video-camera' || categoryId === 'cat-action-camera' ||
    (chosenModel?.name && /camera|dslr|mirrorless|eos|alpha|lumix|nikon|fuji/i.test(chosenModel.name));

  const filtered = models.filter(m => {
    const matchesQuery = m.name.toLowerCase().includes(query.toLowerCase());
    if (!matchesQuery) return false;

    if (isLensCategory && selectedMount !== 'all') {
      const mountObj = LENS_MOUNTS.find(x => x.id === selectedMount);
      if (mountObj) {
        const text = `${m.name} ${m.alt || ''} ${JSON.stringify(m.specs || '')} ${(m.storages || []).join(' ')}`.toLowerCase();
        const matchesMount = mountObj.keywords.some(k => text.includes(k.toLowerCase()));
        return matchesMount;
      }
    }
    return true;
  });
  const canContinue = chosenModel && chosenStorage && chosenColor;

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm p-6 fade-in">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-5 transition-colors">
        <ChevronLeft size={16} /> Back to Brand
      </button>
      <h2 className="text-xl font-bold text-foreground mb-1">
        {isLensCategory ? 'Select Lens Mount & Model' : 'Select Model'}
      </h2>
      <p className="text-sm text-muted-foreground mb-4">Showing models for <span className="font-semibold text-foreground">{brand}</span></p>

      {/* Mount Selector Bar for Camera Lenses */}
      {isLensCategory && (
        <div className="mb-5 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <span>🔍</span> Select Lens Mount:
            </span>
            <span className="text-[11px] text-slate-500">
              {selectedMount === 'all' ? 'All mounts' : LENS_MOUNTS.find(m => m.id === selectedMount)?.name}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LENS_MOUNTS.map((mount) => (
              <button
                key={mount.id}
                type="button"
                onClick={() => setSelectedMount(mount.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedMount === mount.id
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-purple-300'
                }`}
              >
                {mount.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="relative mb-4">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder={isLensCategory ? "Search lens by focal length (e.g. 24-70mm, 50mm)..." : "Search model..."}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-surface transition-all" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4 max-h-52 overflow-y-auto scrollbar-hide">
        {filtered.length > 0 ? filtered.map((model) => (
          <button key={`model-btn-${model.id}`} onClick={() => { setChosenModel(model); setChosenStorage(model.storages[0] || null); setChosenColor(model.colors[0] || null); }}
            className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all duration-150 btn-press ${chosenModel?.id === model.id ? 'border-primary bg-primary-50 shadow-sm ring-1 ring-primary/20' : 'border-border bg-white hover:border-primary/40 hover:bg-primary-50/30'}`}>
            <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
              <img
                src={model.image}
                alt={model.alt}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/assets/images/categories/dslr.png';
                }}
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{model.name}</p>
              <p className="text-xs text-muted-foreground">Up to ₹{model.basePrice.toLocaleString('en-IN')}</p>
            </div>
          </button>
        )) : (
          <div className="col-span-2 text-center py-8 text-muted-foreground text-sm">
            {query ? `No model found for "${query}"` : 'No models available for this brand'}
          </div>
        )}
      </div>

      {chosenModel && (
        <div className="space-y-5 fade-in border-t border-border pt-5">
          <div>
            <p className="text-sm font-semibold text-foreground mb-2">Select Variant / Storage</p>
            <div className="flex flex-wrap gap-2">
              {chosenModel.storages.map(s => (
                <button key={`storage-${s}`} onClick={() => setChosenStorage(s)}
                  className={`px-4 py-2 rounded-xl border-2 text-sm font-semibold transition-all btn-press ${chosenStorage === s ? 'border-primary bg-primary text-white' : 'border-border bg-white text-foreground hover:border-primary/40'}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
          {chosenStorage && (
            <div className="fade-in">
              <p className="text-sm font-semibold text-foreground mb-2">Select Color</p>
              <div className="flex flex-wrap gap-2">
                {chosenModel.colors.map(c => (
                  <button key={`color-${c}`} onClick={() => setChosenColor(c)}
                    className={`px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all btn-press ${chosenColor === c ? 'border-primary bg-primary-50 text-primary font-semibold' : 'border-border bg-white text-foreground hover:border-primary/40'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {canContinue && (
        <div className="mt-5 fade-in">
          <button
            onClick={() => onSelect(chosenModel!.id, chosenModel!.name, chosenStorage!, chosenColor!, chosenModel!.basePrice, selectedLenses)}
            className="w-full py-3 gradient-green text-white rounded-xl font-bold text-sm shadow-green btn-press flex items-center justify-center gap-2"
          >
            <span>{isCamera ? 'Continue →' : 'Continue to Condition Assessment →'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
