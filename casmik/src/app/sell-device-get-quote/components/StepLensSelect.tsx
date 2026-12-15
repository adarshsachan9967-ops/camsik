'use client';
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ArrowRight } from 'lucide-react';

interface LensItem {
  id: string;
  name: string;
  price: number;
  type?: string;
  icon?: string;
}

interface Props {
  selectedLenses: { id: string; name: string; price: number }[];
  onContinue: (lenses: { id: string; name: string; price: number }[]) => void;
  onBack: () => void;
}

const COMMON_LENSES: LensItem[] = [
  { id: 'lens-kit', name: '18-55mm / 16-50mm Standard Kit Lens', type: 'Kit Lens', price: 4500, icon: '📷' },
  { id: 'lens-prime', name: '50mm f/1.8 Prime Portrait Lens', type: 'Prime Lens', price: 7500, icon: '🔍' },
  { id: 'lens-telephoto', name: '55-250mm / 70-300mm Telephoto Zoom', type: 'Telephoto Zoom', price: 9500, icon: '🔭' },
  { id: 'lens-pro-zoom', name: '24-70mm f/2.8 Pro Standard Zoom', type: 'Professional Zoom', price: 26000, icon: '💎' },
  { id: 'lens-wide', name: '10-18mm / 16-35mm Ultra-Wide Angle', type: 'Wide Angle', price: 14000, icon: '🌄' },
  { id: 'lens-flagship-tele', name: '70-200mm f/2.8 Flagship Telephoto', type: 'Pro Telephoto', price: 36000, icon: '⚡' },
];

export default function StepLensSelect({ selectedLenses, onContinue, onBack }: Props) {
  const [addedLenses, setAddedLenses] = useState<{ id: string; name: string; price: number }[]>(selectedLenses || []);
  const [availableLenses, setAvailableLenses] = useState<LensItem[]>(COMMON_LENSES);
  const [customLensName, setCustomLensName] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);

  useEffect(() => {
    fetch('/api/lenses')
      .then(res => res.json())
      .then(data => {
        if (data.success && Array.isArray(data.lenses) && data.lenses.length > 0) {
          setAvailableLenses(data.lenses.filter((l: any) => l.active !== false));
        }
      })
      .catch(() => {});
  }, []);

  const toggleLens = (lens: { id: string; name: string; price: number }) => {
    setAddedLenses(prev => {
      const exists = prev.find(l => l.id === lens.id);
      return exists ? prev.filter(l => l.id !== lens.id) : [...prev, lens];
    });
  };

  const handleAddCustomLens = () => {
    if (!customLensName.trim()) return;
    setAddedLenses(prev => [
      ...prev,
      { id: `custom-lens-${Date.now()}`, name: customLensName.trim(), price: 8000 },
    ]);
    setCustomLensName('');
    setShowCustomInput(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-border shadow-sm p-5 fade-in">
      <div className="flex items-center justify-between gap-2 mb-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft size={15} /> Back to Model
        </button>

        {addedLenses.length > 0 && (
          <span className="px-2.5 py-1 bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-black rounded-lg">
            +{addedLenses.length} Lens Selected (+ ₹ * * * *)
          </span>
        )}
      </div>

      <div className="mb-3">
        <h2 className="text-lg sm:text-xl font-bold text-foreground flex items-center gap-2">
          <span>🔍</span>
          <span>Selling with Camera Lenses? (Optional)</span>
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Select any lenses you want to bundle — our team will inspect and give the best price on review.
        </p>
      </div>

      {/* Compact 2-Column Lens Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-3">
        {availableLenses.map(lens => {
          const isSelected = !!addedLenses.find(l => l.id === lens.id);
          return (
            <button
              key={lens.id}
              type="button"
              onClick={() => toggleLens({ id: lens.id, name: lens.name, price: lens.price })}
              className={`flex items-center gap-2.5 p-2.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                isSelected
                  ? 'border-emerald-600 bg-emerald-50/70 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-emerald-300'
              }`}
            >
              <span className="text-lg flex-shrink-0">{lens.icon || '🔍'}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-900 truncate">{lens.name}</p>
                <div className="flex items-center justify-between mt-0.5">
                  <span className="text-[11px] text-slate-500 truncate">{lens.type || 'Camera Lens'}</span>
                  <span className={`text-[11px] font-black ml-2 ${isSelected ? 'text-emerald-700' : 'text-slate-400'}`}>
                    + ₹ * * * *
                  </span>
                </div>
              </div>
              <div className={`w-4 h-4 rounded border flex items-center justify-center flex-shrink-0 ${
                isSelected ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'
              }`}>
                {isSelected && <span className="text-[10px] font-bold">✓</span>}
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom Lens Input */}
      <div className="mb-4">
        {!showCustomInput ? (
          <button
            type="button"
            onClick={() => setShowCustomInput(true)}
            className="text-xs font-bold text-primary hover:underline"
          >
            + Have another lens? Add custom lens
          </button>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={customLensName}
              onChange={e => setCustomLensName(e.target.value)}
              placeholder="e.g. Sigma 30mm f/1.4 DC DN"
              className="flex-1 px-3 py-1.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
            <button
              type="button"
              onClick={handleAddCustomLens}
              className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-dark whitespace-nowrap"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => setShowCustomInput(false)}
              className="px-2 py-1.5 text-slate-400 hover:text-slate-600 text-xs"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Continue / Skip Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-border/60">
        <button
          type="button"
          onClick={() => onContinue([])}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs sm:text-sm font-semibold text-slate-700 transition-colors"
        >
          Body Only (Skip)
        </button>

        <button
          type="button"
          onClick={() => onContinue(addedLenses)}
          className="flex items-center gap-1.5 px-5 py-2.5 gradient-green text-white rounded-xl font-bold text-xs sm:text-sm shadow-green btn-press"
        >
          <span>{addedLenses.length > 0 ? `Continue with ${addedLenses.length} Lens` : 'Continue'}</span>
          <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
