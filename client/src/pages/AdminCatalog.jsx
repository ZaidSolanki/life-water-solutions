import { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { catalogAPI } from '../services/api';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Package,
  Droplets,
  Award,
  Wrench,
  X,
  CheckCircle,
  Shield,
  Tag,
  Settings
} from 'lucide-react';

const categoryOptions = [
  { value: '', label: 'All Categories' },
  { value: 'Service', label: 'Services', icon: Wrench },
  { value: 'AMC', label: 'AMC Plans', icon: Award },
  { value: 'Product', label: 'Products', icon: Package },
  { value: 'SparePart', label: 'Spare Parts', icon: Droplets },
];

const getCategoryIcon = (category) => {
  switch (category) {
    case 'Service': return <Wrench className="w-4 h-4" />;
    case 'AMC': return <Award className="w-4 h-4" />;
    case 'Product': return <Package className="w-4 h-4" />;
    case 'SparePart': return <Droplets className="w-4 h-4" />;
    default: return <Tag className="w-4 h-4" />;
  }
};

const getCategoryColor = (category) => {
  switch (category) {
    case 'Service': return 'bg-blue-100 text-blue-800';
    case 'AMC': return 'bg-purple-100 text-purple-800';
    case 'Product': return 'bg-green-100 text-green-800';
    case 'SparePart': return 'bg-orange-100 text-orange-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const AdminCatalog = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    category: 'Service',
    description: '',
    price: 0,
    originalPrice: 0,
    features: [''],
    warranty: '',
    isPopular: false,
    isActive: true,
    brand: '',
    specifications: {},
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const response = await catalogAPI.getAll({ 
        category: categoryFilter, 
        active: 'false',
        search 
      });
      setItems(response.data.all || []);
    } catch (err) {
      console.error('Failed to fetch catalog:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [categoryFilter, search]);

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      category: 'Service',
      description: '',
      price: 0,
      originalPrice: 0,
      features: [''],
      warranty: '',
      isPopular: false,
      isActive: true,
      brand: '',
      specifications: {},
    });
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      category: item.category,
      description: item.description || '',
      price: item.price,
      originalPrice: item.originalPrice || 0,
      features: item.features && item.features.length > 0 ? [...item.features] : [''],
      warranty: item.warranty || '',
      isPopular: item.isPopular,
      isActive: item.isActive,
      brand: item.brand || '',
      specifications: item.specifications || {},
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const data = {
        ...formData,
        features: formData.features.filter(f => f.trim()),
        originalPrice: formData.originalPrice || undefined,
        specifications: Object.fromEntries(
          Object.entries(formData.specifications).filter(([_, v]) => v)
        ),
      };
      
      if (editingItem) {
        await catalogAPI.update(editingItem._id, data);
      } else {
        await catalogAPI.create(data);
      }
      setShowModal(false);
      fetchItems();
    } catch (err) {
      console.error('Failed to save item:', err);
      alert('Failed to save. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      await catalogAPI.delete(id);
      fetchItems();
    } catch (err) {
      console.error('Failed to delete item:', err);
      alert('Failed to delete. Please try again.');
    }
  };

  const addFeature = () => {
    setFormData(prev => ({ ...prev, features: [...prev.features, ''] }));
  };

  const removeFeature = (index) => {
    setFormData(prev => ({ ...prev, features: prev.features.filter((_, i) => i !== index) }));
  };

  const updateFeature = (index, value) => {
    setFormData(prev => {
      const newFeatures = [...prev.features];
      newFeatures[index] = value;
      return { ...prev, features: newFeatures };
    });
  };

  const addSpec = () => {
    setFormData(prev => ({ ...prev, specifications: { ...prev.specifications, ['']: '' } }));
  };

  const removeSpec = (key) => {
    setFormData(prev => {
      const newSpecs = { ...prev.specifications };
      delete newSpecs[key];
      return { ...prev, specifications: newSpecs };
    });
  };

  const updateSpecKey = (oldKey, newKey) => {
    setFormData(prev => {
      const newSpecs = { ...prev.specifications };
      const value = newSpecs[oldKey];
      delete newSpecs[oldKey];
      newSpecs[newKey] = value;
      return { ...prev, specifications: newSpecs };
    });
  };

  const updateSpecValue = (key, value) => {
    setFormData(prev => ({ ...prev, specifications: { ...prev.specifications, [key]: value } }));
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-display font-bold text-3xl text-primary">Catalog Manager</h1>
            <p className="text-gray-600 mt-1">Manage services, AMC plans, products & spare parts</p>
          </div>
          <button onClick={openAddModal} className="btn-primary">
            <Plus className="w-4 h-4 mr-1" /> Add New Item
          </button>
        </div>

        <div className="card">
          <div className="p-6 border-b border-ice-dark">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  placeholder="Search by title, brand..."
                  className="input-field pl-10"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => { setCategoryFilter(e.target.value); setCurrentPage(1); }}
                className="input-field w-auto min-w-[180px]"
              >
                {categoryOptions.map(cat => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full" role="table">
              <thead className="bg-ice">
                <tr>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Item</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Category</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Price</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Popular</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Active</th>
                  <th className="p-4 text-left text-sm font-semibold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ice-dark">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <Loader2 className="w-6 h-6 animate-spin text-primary" />
                        <span className="text-gray-500">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-gray-500">No items found</td>
                  </tr>
                ) : (
                  items.map((item) => (
                    <tr key={item._id} className="hover:bg-ice/50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getCategoryColor(item.category)}`}>
                            {getCategoryIcon(item.category)}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">{item.title}</p>
                            {item.brand && <p className="text-xs text-gray-500">{item.brand}</p>}
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                          {getCategoryIcon(item.category)}
                          {item.category}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="font-semibold text-primary">₹{item.price.toLocaleString('en-IN')}</span>
                        {item.originalPrice && (
                          <span className="text-sm text-gray-400 line-through ml-2">₹{item.originalPrice.toLocaleString('en-IN')}</span>
                        )}
                      </td>
                      <td className="p-4">
                        {item.isPopular ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                            <CheckCircle className="w-3 h-3" /> Yes
                          </span>
                        ) : (
                          <span className="text-gray-400 text-sm">No</span>
                        )}
                      </td>
                      <td className="p-4">
                        {item.isActive ? (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                            <CheckCircle className="w-3 h-3" /> Active
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-800 rounded-full text-xs font-medium">
                            <X className="w-3 h-3" /> Inactive
                          </span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEditModal(item)}
                            className="p-2 text-gray-500 hover:text-primary hover:bg-ice rounded-lg transition-colors"
                            aria-label="Edit"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(item._id)}
                            className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto" onClick={() => setShowModal(false)} role="dialog" aria-modal="true" aria-labelledby="catalog-modal-title">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
              <div className="p-6 border-b border-ice-dark flex items-center justify-between sticky top-0 bg-white z-10">
                <h2 id="catalog-modal-title" className="font-display font-bold text-xl text-primary">{editingItem ? 'Edit Item' : 'Add New Item'}</h2>
                <button onClick={() => setShowModal(false)} className="p-2 text-gray-500 hover:text-gray-700 hover:bg-ice rounded-lg">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                    <input type="text" value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} className="input-field" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                    <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="input-field" required>
                      <option value="Service">Service</option>
                      <option value="AMC">AMC Plan</option>
                      <option value="Product">Product</option>
                      <option value="SparePart">Spare Part</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹) *</label>
                    <input type="number" value={formData.price} onChange={(e) => setFormData({...formData, price: parseFloat(e.target.value) || 0})} className="input-field" min="0" step="1" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Original Price (₹)</label>
                    <input type="number" value={formData.originalPrice} onChange={(e) => setFormData({...formData, originalPrice: parseFloat(e.target.value) || 0})} className="input-field" min="0" step="1" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Brand</label>
                    <input type="text" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} className="input-field" placeholder="e.g., Kent, Aquaguard, Life Water Solutions" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="input-field min-h-[100px]" rows={3} placeholder="Brief description of the service/product" />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium text-gray-700">Features</label>
                    <button type="button" onClick={addFeature} className="text-sm text-accent hover:underline flex items-center gap-1">
                      <Plus className="w-4 h-4" /> Add Feature
                    </button>
                  </div>
                  <div className="space-y-2">
                    {formData.features.map((feature, index) => (
                      <div key={index} className="flex gap-2">
                        <input
                          type="text"
                          value={feature}
                          onChange={(e) => updateFeature(index, e.target.value)}
                          className="input-field flex-1"
                          placeholder={`Feature ${index + 1}`}
                        />
                        {formData.features.length > 1 && (
                          <button type="button" onClick={() => removeFeature(index)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Warranty</label>
                  <input type="text" value={formData.warranty} onChange={(e) => setFormData({...formData, warranty: e.target.value})} className="input-field" placeholder="e.g., 1 year on parts, 90 days service warranty" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={formData.isPopular} onChange={(e) => setFormData({...formData, isPopular: e.target.checked})} className="w-4 h-4 text-primary rounded focus:ring-primary" />
                    <span className="text-sm text-gray-700">Mark as Popular</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={formData.isActive} onChange={(e) => setFormData({...formData, isActive: e.target.checked})} className="w-4 h-4 text-primary rounded focus:ring-primary" />
                    <span className="text-sm text-gray-700">Active</span>
                  </label>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="block text-sm font-medium text-gray-700">Specifications</label>
                    <button type="button" onClick={addSpec} className="text-sm text-accent hover:underline flex items-center gap-1">
                      <Plus className="w-4 h-4" /> Add Spec
                    </button>
                  </div>
                  <div className="space-y-2">
                    {Object.entries(formData.specifications).map(([key, value]) => (
                      <div key={key} className="flex gap-2">
                        <input
                          type="text"
                          value={key}
                          onChange={(e) => { if (e.target.value !== key) updateSpecKey(key, e.target.value); }}
                          className="input-field w-1/2"
                          placeholder="Spec name (e.g., Capacity)"
                        />
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => updateSpecValue(key, e.target.value)}
                          className="input-field flex-1"
                          placeholder="Spec value (e.g., 12 Liters)"
                        />
                        <button type="button" onClick={() => removeSpec(key)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-ice-dark flex gap-3 justify-end">
                  <button type="button" onClick={() => setShowModal(false)} className="btn-outline">Cancel</button>
                  <button type="submit" disabled={submitting} className="btn-primary">
                    {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : (editingItem ? 'Update Item' : 'Create Item')}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminCatalog;