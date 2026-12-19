'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  ChevronDown,
  ExternalLink,
  RotateCcw,
  Sparkles,
  Camera,
  Smartphone,
  Laptop,
  Tablet,
  CheckCircle,
  X,
  BatteryCharging,
  ShieldCheck,
} from 'lucide-react';
import {
  RefurbishedProduct,
  ProductCategory,
  ProductCondition,
  getRefurbishedProducts,
  saveRefurbishedProducts,
  resetRefurbishedProducts,
  getModelKey,
} from '@/lib/refurbishedCatalog';

const conditionColors: Record<ProductCondition, string> = {
  Superb: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  Good: 'bg-blue-50 text-blue-700 border border-blue-200',
  Fair: 'bg-amber-50 text-amber-700 border border-amber-200',
};

const statusColors = {
  available: 'bg-emerald-50 text-emerald-700',
  sold: 'bg-gray-100 text-gray-500',
  reserved: 'bg-orange-50 text-orange-700',
};

export default function AdminRefurbished() {
  const [search, setSearch] = useState('');
  const [filterCondition, setFilterCondition] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterModel, setFilterModel] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editProduct, setEditProduct] = useState<RefurbishedProduct | null>(null);
  const [devices, setDevices] = useState<RefurbishedProduct[]>([]);

  // Form fields for Add / Edit
  const [formUnitCode, setFormUnitCode] = useState('');
  const [formModel, setFormModel] = useState('');
  const [formModelId, setFormModelId] = useState('');
  const [formBrand, setFormBrand] = useState('Apple');
  const [formCategory, setFormCategory] = useState<ProductCategory>('Smartphones');
  const [formCondition, setFormCondition] = useState<ProductCondition>('Superb');
  const [formDents, setFormDents] = useState('Mint');
  const [formConditionNote, setFormConditionNote] = useState('Like new, minimal marks');
  const [formStorage, setFormStorage] = useState('128GB');
  const [formColor, setFormColor] = useState('Natural Titanium');
  const [formSellingPrice, setFormSellingPrice] = useState('58999');
  const [formOriginalPrice, setFormOriginalPrice] = useState('134900');
  const [formBattery, setFormBattery] = useState('98');
  const [formWarranty, setFormWarranty] = useState('12 months');
  const [formDeliveryDays, setFormDeliveryDays] = useState('2');
  const [formRating, setFormRating] = useState('4.9');
  const [formStock, setFormStock] = useState('1');
  const [formImage, setFormImage] = useState('/assets/images/refurbished/iphone-15-pro.png');
  const [formGallery, setFormGallery] = useState<string[]>(['/assets/images/refurbished/iphone-15-pro.png']);
  const [formVideoUrl, setFormVideoUrl] = useState('');
  const [formSpecs, setFormSpecs] = useState('');
  const [formStatus, setFormStatus] = useState<'available' | 'reserved' | 'sold'>('available');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [videoDurationLabel, setVideoDurationLabel] = useState('');

  const compressToDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 900;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', 0.82));
          } else {
            resolve(String(reader.result));
          }
        };
        img.onerror = () => resolve(String(reader.result));
        img.src = String(reader.result);
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });

  const uploadPhotoFile = async (file: File): Promise<string> => {
    const compressedDataUrl = await compressToDataUrl(file);
    try {
      const res = await fetch('/api/imagekit/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          file: compressedDataUrl,
          fileName: `ref-${Date.now()}-${file.name.replace(/\.[^.]+$/, '.jpg')}`,
          folder: '/casmik/refurbished',
        }),
      });
      const data = await res.json();
      if (data?.success && data?.data?.url) return data.data.url;
    } catch {
      // Fallback to compressed local Data URL
    }
    return compressedDataUrl;
  };

  const getVideoDuration = (file: File): Promise<number> =>
    new Promise((resolve) => {
      const video = document.createElement('video');
      video.preload = 'metadata';
      video.onloadedmetadata = () => {
        URL.revokeObjectURL(video.src);
        resolve(video.duration || 0);
      };
      video.onerror = () => resolve(0);
      video.src = URL.createObjectURL(file);
    });

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVideo(true);
    try {
      const duration = await getVideoDuration(file);
      if (duration > 25) {
        alert(`Video is ${Math.round(duration)}s long. Please upload a short 15–20 second video (max 25s).`);
        return;
      }
      setVideoDurationLabel(duration > 0 ? `${Math.round(duration)}s` : '15-20s');
      const fd = new FormData();
      fd.append('file', file);
      fd.append('fileName', `ref-vid-${Date.now()}-${file.name}`);
      fd.append('folder', '/casmik/refurbished/videos');
      const res = await fetch('/api/imagekit/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (data?.success && data?.data?.url) {
        setFormVideoUrl(data.data.url);
      } else {
        alert(data?.error || 'Failed to upload video to ImageKit.');
      }
    } catch {
      alert('Failed to upload video. Please try again.');
    } finally {
      setUploadingVideo(false);
      e.target.value = '';
    }
  };

  const handleMainPhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const url = await uploadPhotoFile(file);
      setFormImage(url);
      setFormGallery((prev) => [url, ...prev.filter((p) => p !== url)]);
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleAnglePhotosUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadingPhoto(true);
    try {
      const urls = await Promise.all(files.map(uploadPhotoFile));
      setFormGallery((prev) => {
        const merged = [...prev];
        urls.forEach((u) => {
          if (!merged.includes(u)) merged.push(u);
        });
        return merged;
      });
      if (!formImage && urls[0]) setFormImage(urls[0]);
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const fetchDevices = async () => {
    try {
      const res = await fetch('/api/refurbished');
      const data = await res.json();
      if (data.success && Array.isArray(data.products) && data.products.length > 0) {
        setDevices(data.products);
        saveRefurbishedProducts(data.products);
        return;
      }
    } catch (e) {
      console.warn('Error fetching refurbished from API:', e);
    }
    setDevices(getRefurbishedProducts());
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const generateUnitCode = () => `REF-${Math.floor(1000 + Math.random() * 9000)}`;

  const openAddModal = () => {
    setEditProduct(null);
    setFormUnitCode(generateUnitCode());
    setFormModel('');
    setFormModelId('');
    setFormBrand('Apple');
    setFormCategory('Smartphones');
    setFormCondition('Superb');
    setFormDents('Mint');
    setFormConditionNote('Like new, zero dents');
    setFormStorage('128GB');
    setFormColor('Natural Titanium');
    setFormSellingPrice('58999');
    setFormOriginalPrice('134900');
    setFormBattery('98');
    setFormWarranty('12 months');
    setFormDeliveryDays('2');
    setFormRating('4.9');
    setFormStock('1');
    setFormImage('/assets/images/refurbished/iphone-15-pro.png');
    setFormGallery(['/assets/images/refurbished/iphone-15-pro.png']);
    setFormVideoUrl('');
    setVideoDurationLabel('');
    setFormSpecs('Certified authentic, 45-point testing passed');
    setFormStatus('available');
    setShowAddModal(true);
  };

  const openAddVariantModal = (source: RefurbishedProduct) => {
    setEditProduct(null);
    setFormUnitCode(generateUnitCode());
    setFormModel(source.model);
    setFormModelId(getModelKey(source));
    setFormBrand(source.brand);
    setFormCategory(source.category);
    setFormCondition(source.condition);
    setFormDents(source.dents || 'Mint');
    setFormConditionNote(source.conditionNote || 'Like new, zero dents');
    setFormStorage(source.storage);
    setFormColor(source.color);
    setFormSellingPrice(source.sellingPrice.toString());
    setFormOriginalPrice(source.originalPrice.toString());
    setFormBattery(source.batteryHealth.toString());
    setFormWarranty(source.warranty || '12 months');
    setFormDeliveryDays((source.deliveryDays || 2).toString());
    setFormRating((source.rating || 4.9).toString());
    setFormStock('1');
    setFormImage(source.image);
    setFormGallery(source.gallery && source.gallery.length > 0 ? source.gallery : [source.image]);
    setFormVideoUrl('');
    setVideoDurationLabel('');
    setFormSpecs(source.specs || '');
    setFormStatus('available');
    setShowAddModal(true);
  };

  const openEditModal = (p: RefurbishedProduct) => {
    setEditProduct(p);
    setFormUnitCode(p.unitCode || `REF-${p.id.slice(-4).toUpperCase()}`);
    setFormModel(p.model);
    setFormModelId(p.modelId || getModelKey(p));
    setFormBrand(p.brand);
    setFormCategory(p.category);
    setFormCondition(p.condition);
    setFormDents(p.dents || (p.condition === 'Superb' ? 'Mint' : p.condition === 'Good' ? 'Micro-Marks' : 'Minor Dent'));
    setFormConditionNote(p.conditionNote || 'Like new, minimal marks');
    setFormStorage(p.storage);
    setFormColor(p.color);
    setFormSellingPrice(p.sellingPrice.toString());
    setFormOriginalPrice(p.originalPrice.toString());
    setFormBattery(p.batteryHealth.toString());
    setFormWarranty(p.warranty);
    setFormDeliveryDays((p.deliveryDays || 2).toString());
    setFormRating((p.rating || 4.9).toString());
    setFormStock(p.stock.toString());
    setFormImage(p.image);
    setFormGallery(p.gallery && p.gallery.length > 0 ? p.gallery : [p.image]);
    setFormVideoUrl(p.videoUrl || '');
    setVideoDurationLabel('');
    setFormSpecs(p.specs || '');
    setFormStatus(p.status);
    setShowAddModal(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const sellP = parseInt(formSellingPrice, 10) || 0;
    const origP = parseInt(formOriginalPrice, 10) || sellP;
    const discount = origP > sellP ? Math.round(((origP - sellP) / origP) * 100) : 0;
    const stockQty = parseInt(formStock, 10) || 1;
    const deliveryNum = parseInt(formDeliveryDays, 10) || 2;
    const ratingNum = parseFloat(formRating) || 4.9;
    const finalGallery = formGallery.length > 0
      ? [formImage, ...formGallery.filter((g) => g !== formImage)]
      : [formImage];

    let updatedList: RefurbishedProduct[];

    if (editProduct) {
      const updatedItem: RefurbishedProduct = {
        ...editProduct,
        unitCode: formUnitCode.trim() || editProduct.unitCode || generateUnitCode(),
        model: formModel,
        brand: formBrand,
        category: formCategory,
        condition: formCondition,
        dents: formDents,
        conditionNote: formConditionNote,
        storage: formStorage,
        color: formColor,
        sellingPrice: sellP,
        originalPrice: origP,
        discount,
        batteryHealth: isNaN(Number(formBattery)) ? formBattery : Number(formBattery),
        warranty: formWarranty,
        deliveryDays: deliveryNum,
        rating: ratingNum,
        stock: stockQty,
        image: formImage,
        gallery: finalGallery,
        videoUrl: formVideoUrl || undefined,
        specs: formSpecs,
        status: formStatus,
      };

      updatedList = devices.map((item) => (item.id === editProduct.id ? updatedItem : item));

      fetch('/api/refurbished', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedItem),
      }).catch((err) => console.error('Failed to update product via API:', err));
    } else {
      const computedModelId =
        formModelId && formModelId.trim() !== ''
          ? formModelId.trim().toLowerCase()
          : formModel.toLowerCase().replace(/[^a-z0-9]+/g, '-');

      const newProduct: RefurbishedProduct = {
        id: 'ref-' + Date.now(),
        unitCode: formUnitCode.trim() || generateUnitCode(),
        modelId: computedModelId,
        brand: formBrand,
        model: formModel,
        category: formCategory,
        condition: formCondition,
        dents: formDents,
        conditionNote: formConditionNote,
        storage: formStorage,
        color: formColor,
        sellingPrice: sellP,
        originalPrice: origP,
        discount,
        batteryHealth: isNaN(Number(formBattery)) ? formBattery : Number(formBattery),
        warranty: formWarranty,
        rating: ratingNum,
        reviews: 50,
        deliveryDays: deliveryNum,
        image: formImage,
        gallery: finalGallery,
        videoUrl: formVideoUrl || undefined,
        stock: stockQty,
        status: formStatus,
        specs: formSpecs,
        inspectionReport: {
          display: 'Passed',
          battery: 'Passed',
          camera: 'Passed',
          speakers: 'Passed',
          chargingPort: 'Passed',
          sensor: 'Passed',
        },
      };

      updatedList = [newProduct, ...devices];

      // Live MongoDB Insert
      fetch('/api/refurbished', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProduct),
      }).catch((err) => console.error('Failed to create product via API:', err));
    }

    setDevices(updatedList);
    saveRefurbishedProducts(updatedList);
    setShowAddModal(false);
    setEditProduct(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this refurbished product?')) {
      // Live MongoDB Delete
      fetch(`/api/refurbished?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      }).catch((err) => console.error('Failed to delete product via API:', err));

      const updatedList = devices.filter((x) => x.id !== id);
      setDevices(updatedList);
      saveRefurbishedProducts(updatedList);
    }
  };

  const handleReset = async () => {
    if (confirm('Reset refurbished inventory to official default catalog?')) {
      try {
        const res = await fetch('/api/refurbished', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: 'reset' }),
        });
        const data = await res.json();
        if (data.success && Array.isArray(data.products)) {
          setDevices(data.products);
          saveRefurbishedProducts(data.products);
          return;
        }
      } catch (err) {
        console.error('Failed to reset via API:', err);
      }
      const resetList = resetRefurbishedProducts();
      setDevices(resetList);
    }
  };

  const uniqueModels = Array.from(
    new Map(
      devices.map((d) => [
        getModelKey(d),
        {
          modelKey: getModelKey(d),
          model: d.model,
          brand: d.brand,
          category: d.category,
          image: d.image,
          specs: d.specs || '',
        },
      ])
    ).values()
  );

  const filtered = devices.filter((d) => {
    const matchSearch =
      d.model.toLowerCase().includes(search.toLowerCase()) ||
      d.brand.toLowerCase().includes(search.toLowerCase()) ||
      d.category.toLowerCase().includes(search.toLowerCase()) ||
      getModelKey(d).includes(search.toLowerCase());
    const matchCond = filterCondition === 'all' || d.condition.toLowerCase() === filterCondition.toLowerCase();
    const matchCat = filterCategory === 'all' || d.category.toLowerCase() === filterCategory.toLowerCase();
    const matchModel = filterModel === 'all' || getModelKey(d) === filterModel;
    return matchSearch && matchCond && matchCat && matchModel;
  });

  const totalStock = devices.reduce((s, d) => s + d.stock, 0);
  const avgDiscount = devices.length > 0 ? Math.round(devices.reduce((s, d) => s + d.discount, 0) / devices.length) : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold mb-1">
            <Sparkles size={13} />
            LIVE CATALOG STORE SYNC
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-gray-900">Refurbished Devices Catalog</h2>
          <p className="text-xs sm:text-sm text-gray-500">
            Manage certified inventory across Smartphones, Cameras, Laptops, Tablets & Wearables
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href="/buy-refurbished"
            target="_blank"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-gray-200 text-gray-700 text-xs font-bold hover:bg-gray-50 transition-colors"
          >
            <span>Live Store Preview</span>
            <ExternalLink size={14} />
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-gray-600 text-xs font-bold hover:bg-gray-50 transition-colors"
            title="Reset to default seed products"
          >
            <RotateCcw size={13} />
            <span>Reset Defaults</span>
          </button>

          <button
            type="button"
            onClick={openAddModal}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-bold shadow-md transition-colors"
          >
            <Plus size={16} />
            <span>Add Device</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Listings', value: devices.length, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Total Stock Available', value: totalStock + ' units', color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Avg Buyer Discount', value: avgDiscount + '%', color: 'text-purple-600', bg: 'bg-purple-50' },
          {
            label: 'Active Listings',
            value: devices.filter((d) => d.status === 'available').length,
            color: 'text-teal-600',
            bg: 'bg-teal-50',
          },
        ].map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <p className="text-xl sm:text-2xl font-black text-gray-900">{kpi.value}</p>
            <p className={`text-xs font-bold mt-1 ${kpi.color}`}>{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search model, brand or specs..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <div className="relative">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 text-xs font-bold border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white"
          >
            <option value="all">All Categories</option>
            <option value="Smartphones">Smartphones</option>
            <option value="Cameras">Cameras & Optics</option>
            <option value="Laptops">Laptops</option>
            <option value="Tablets">Tablets</option>
            <option value="Smartwatches">Smartwatches</option>
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={filterModel}
            onChange={(e) => setFilterModel(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 text-xs font-bold border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white max-w-[200px] truncate"
          >
            <option value="all">All Models Family</option>
            {uniqueModels.map((m) => (
              <option key={m.modelKey} value={m.modelKey}>
                {m.brand} {m.model}
              </option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={filterCondition}
            onChange={(e) => setFilterCondition(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2 text-xs font-bold border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 bg-white"
          >
            <option value="all">All Conditions</option>
            <option value="Superb">Superb</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Grid of Devices */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((device) => (
          <div
            key={device.id}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="relative bg-gray-50 h-44 flex items-center justify-center p-3">
                <img src={device.image} alt={device.model} className="h-32 object-contain" />
                <span className={`absolute top-3 left-3 text-[10px] font-extrabold px-2.5 py-1 rounded-md ${conditionColors[device.condition]}`}>
                  {device.condition}
                </span>
                <span className="absolute top-3 right-3 text-xs font-black px-2 py-0.5 rounded-lg bg-emerald-50 text-emerald-700">
                  {device.discount}% OFF
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    {device.unitCode && (
                      <span className="inline-block text-[10px] font-black px-2 py-0.5 rounded bg-slate-100 text-slate-700 mb-1">
                        #{device.unitCode}
                      </span>
                    )}
                    <h3 className="font-extrabold text-gray-900 text-sm">{device.model}</h3>
                    <p className="text-xs text-gray-500">
                      {device.brand} · {device.storage} · {device.color}
                    </p>
                  </div>
                  <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${statusColors[device.status]}`}>
                    {device.status}
                  </span>
                </div>

                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-lg font-black text-gray-900">₹{device.sellingPrice.toLocaleString('en-IN')}</span>
                  <span className="text-xs text-gray-400 line-through">₹{device.originalPrice.toLocaleString('en-IN')}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                  <div className="bg-gray-50 rounded-xl p-2">
                    <p className="text-xs font-black text-gray-900 truncate">
                      {typeof device.batteryHealth === 'number' ? `${device.batteryHealth}%` : device.batteryHealth}
                    </p>
                    <p className="text-[10px] text-gray-400">Health/Diag</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2">
                    <p className="text-xs font-black text-gray-900">{device.warranty}</p>
                    <p className="text-[10px] text-gray-400">Warranty</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-2">
                    <p className="text-xs font-black text-gray-900">{device.stock} units</p>
                    <p className="text-[10px] text-gray-400">In Stock</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 pt-0 border-t border-gray-100 flex items-center justify-between mt-2">
              <span className="text-xs font-bold text-gray-500">{device.category}</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => openAddVariantModal(device)}
                  className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-[11px] font-extrabold transition-colors flex items-center gap-1 cursor-pointer"
                  title="Add another unit with same model & variant"
                >
                  <Plus size={12} />
                  <span>Add Unit</span>
                </button>
                <button
                  type="button"
                  onClick={() => openEditModal(device)}
                  className="p-2 rounded-xl hover:bg-blue-50 text-blue-600 transition-colors cursor-pointer"
                  title="Edit product"
                >
                  <Edit2 size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(device.id)}
                  className="p-2 rounded-xl hover:bg-red-50 text-red-500 transition-colors cursor-pointer"
                  title="Delete product"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-xl p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg sm:text-xl font-black text-gray-900">
                {editProduct ? 'Edit Refurbished Device' : 'Add Refurbished Device'}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowAddModal(false);
                  setEditProduct(null);
                }}
                className="text-gray-400 hover:text-gray-600 p-1"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              {/* Row 1: Unique Product Number + Product Title */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">Unique Product No. *</label>
                  <input
                    required
                    value={formUnitCode}
                    onChange={(e) => setFormUnitCode(e.target.value)}
                    placeholder="REF-1001"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-bold text-gray-700 mb-1 block">Product Title *</label>
                  <input
                    required
                    value={formModel}
                    onChange={(e) => {
                      setFormModel(e.target.value);
                      if (!formModelId) {
                        setFormModelId(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
                      }
                    }}
                    placeholder="e.g. iPhone 15 Pro, Canon EOS R"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* Row 2: Upload Main Photo + Different Angle Photos */}
              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-black text-slate-800">
                    Photos (1 Main + Angle Photos)
                  </span>
                  <div className="flex items-center gap-2">
                    <label className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer transition-colors">
                      {uploadingPhoto ? 'Uploading...' : 'Upload Main Photo'}
                      <input type="file" accept="image/*" onChange={handleMainPhotoUpload} className="hidden" />
                    </label>
                    <label className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold cursor-pointer transition-colors">
                      + Upload Angle Photos
                      <input type="file" accept="image/*" multiple onChange={handleAnglePhotosUpload} className="hidden" />
                    </label>
                  </div>
                </div>

                {/* Photo Previews */}
                <div className="flex flex-wrap gap-2">
                  {formGallery.map((imgUrl, idx) => {
                    const isMain = imgUrl === formImage;
                    return (
                      <div
                        key={`${idx}-${imgUrl.slice(0, 24)}`}
                        className={`relative w-16 h-16 rounded-xl border-2 overflow-hidden bg-white flex items-center justify-center group ${
                          isMain ? 'border-emerald-600 ring-2 ring-emerald-500/20' : 'border-slate-200'
                        }`}
                      >
                        <img src={imgUrl} alt={`Angle ${idx + 1}`} className="w-full h-full object-contain p-1" />
                        {isMain ? (
                          <span className="absolute bottom-0 inset-x-0 bg-emerald-600 text-white text-[9px] font-black text-center py-0.5">
                            MAIN
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setFormImage(imgUrl)}
                            className="absolute bottom-0 inset-x-0 bg-black/70 text-white text-[9px] font-bold text-center py-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            Set Main
                          </button>
                        )}
                        {formGallery.length > 1 && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = formGallery.filter((_, i) => i !== idx);
                              setFormGallery(next);
                              if (isMain && next[0]) setFormImage(next[0]);
                            }}
                            className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            ×
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Row 2.5: 15-20s Product Video Upload (Compressed via ImageKit) */}
              <div className="p-3.5 rounded-2xl bg-indigo-50/60 border border-indigo-200/80 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-black text-slate-800 block">
                      Product Video (15–20 sec, Optional)
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Saved in compressed MP4 format on ImageKit for smooth playback
                    </span>
                  </div>
                  <label className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer transition-colors">
                    {uploadingVideo ? 'Compressing & Uploading...' : formVideoUrl ? 'Replace Video' : '+ Upload 15–20s Video'}
                    <input type="file" accept="video/mp4,video/quicktime,video/webm" onChange={handleVideoUpload} className="hidden" />
                  </label>
                </div>

                {formVideoUrl && (
                  <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-indigo-200">
                    <video
                      src={formVideoUrl}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="w-28 h-16 rounded-lg object-cover bg-black"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-emerald-700">
                        ✓ Compressed Video Ready {videoDurationLabel ? `(${videoDurationLabel})` : ''}
                      </p>
                      <p className="text-[10px] text-slate-400 truncate">{formVideoUrl}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setFormVideoUrl('');
                        setVideoDurationLabel('');
                      }}
                      className="px-2.5 py-1 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs font-bold"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              {/* Row 3: Brand, Category, Variant, Color */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">Brand</label>
                  <input
                    required
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    placeholder="Apple, Sony..."
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value as ProductCategory)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="Smartphones">Smartphones</option>
                    <option value="Cameras">Cameras</option>
                    <option value="Laptops">Laptops</option>
                    <option value="Tablets">Tablets</option>
                    <option value="Smartwatches">Smartwatches</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">Variant</label>
                  <input
                    value={formStorage}
                    onChange={(e) => setFormStorage(e.target.value)}
                    placeholder="128GB / Body"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">Color</label>
                  <input
                    value={formColor}
                    onChange={(e) => setFormColor(e.target.value)}
                    placeholder="Black"
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* Row 4: Price, MRP, Stock */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">Selling Price (₹) *</label>
                  <input
                    required
                    type="number"
                    value={formSellingPrice}
                    onChange={(e) => setFormSellingPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">MRP (₹)</label>
                  <input
                    required
                    type="number"
                    value={formOriginalPrice}
                    onChange={(e) => setFormOriginalPrice(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1 block">Stock</label>
                  <input
                    type="number"
                    min="1"
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>
              </div>

              {/* Row 5: Quick 1-Word Dropdowns (Battery, Dents, Warranty, Delivery, Rating) */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">Battery Health</label>
                  <select
                    value={formBattery}
                    onChange={(e) => setFormBattery(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-2.5 py-2 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="100">100%</option>
                    <option value="98">98%</option>
                    <option value="95">95%</option>
                    <option value="92">92%</option>
                    <option value="90">90%</option>
                    <option value="85">85%</option>
                    <option value="80">80%</option>
                    <option value="Shutter < 5k">Shutter &lt; 5k</option>
                    <option value="Shutter < 15k">Shutter &lt; 15k</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">Dents</label>
                  <select
                    value={formDents}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormDents(val);
                      if (val === 'Mint') {
                        setFormCondition('Superb');
                        setFormConditionNote('Mint condition, zero dents');
                      } else if (val === 'Micro-Marks') {
                        setFormCondition('Good');
                        setFormConditionNote('Light micro-marks, zero dents');
                      } else if (val === 'Minor Dent') {
                        setFormCondition('Fair');
                        setFormConditionNote('Minor dent, 100% functional');
                      } else {
                        setFormCondition('Fair');
                        setFormConditionNote('Visible marks, 100% functional');
                      }
                    }}
                    className="w-full border border-gray-200 rounded-xl px-2.5 py-2 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="Mint">Mint</option>
                    <option value="Micro-Marks">Micro-Marks</option>
                    <option value="Minor Dent">Minor Dent</option>
                    <option value="Visible Marks">Visible</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">Warranty</label>
                  <select
                    value={formWarranty}
                    onChange={(e) => setFormWarranty(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-2.5 py-2 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="12 months">12 Months</option>
                    <option value="6 months">6 Months</option>
                    <option value="3 months">3 Months</option>
                    <option value="1 month">1 Month</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">Delivery</label>
                  <select
                    value={formDeliveryDays}
                    onChange={(e) => setFormDeliveryDays(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-2.5 py-2 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="1">1 Day</option>
                    <option value="2">2 Days</option>
                    <option value="3">3 Days</option>
                    <option value="5">5 Days</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-700 mb-1 block">Rating</label>
                  <select
                    value={formRating}
                    onChange={(e) => setFormRating(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl px-2.5 py-2 text-xs font-semibold bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  >
                    <option value="5.0">5.0 ★</option>
                    <option value="4.9">4.9 ★</option>
                    <option value="4.8">4.8 ★</option>
                    <option value="4.7">4.7 ★</option>
                    <option value="4.5">4.5 ★</option>
                  </select>
                </div>
              </div>

              {/* Row 6: Short Description */}
              <div>
                <label className="text-xs font-bold text-gray-700 mb-1 block">Description</label>
                <textarea
                  rows={2}
                  value={formSpecs}
                  onChange={(e) => setFormSpecs(e.target.value)}
                  placeholder="Short specs & condition summary..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddModal(false);
                    setEditProduct(null);
                  }}
                  className="flex-1 border border-gray-200 text-gray-700 py-2.5 rounded-xl text-sm font-bold hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-sm font-bold transition-colors shadow-md"
                >
                  {editProduct ? 'Save Changes' : 'Add to Inventory'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}